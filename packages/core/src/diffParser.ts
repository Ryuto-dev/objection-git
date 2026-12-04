import type { DiffLine, ParsedDiff, ParsedDiffFile, ParsedDiffHunk } from './types.js';

const IGNORED_PATH_PATTERNS: RegExp[] = [
  /(^|\/)package-lock\.json$/i,
  /(^|\/)pnpm-lock\.yaml$/i,
  /(^|\/)yarn\.lock$/i,
  /(^|\/)bun\.lockb?$/i,
  /(^|\/)Cargo\.lock$/i,
  /(^|\/)poetry\.lock$/i,
  /\.min\.(js|css)$/i,
  /\.map$/i,
  /(^|\/)dist\//i,
  /(^|\/)build\//i,
  /\.(png|jpg|jpeg|gif|webp|ico|woff2?|ttf|eot|pdf|zip|tar|gz)$/i,
];

function shouldIgnorePath(filePath: string): boolean {
  return IGNORED_PATH_PATTERNS.some((re) => re.test(filePath));
}

function cleanDiffPath(raw: string): string {
  const trimmed = raw.trim().replace(/^"(.*)"$/, '$1');
  if (trimmed === '/dev/null') return '/dev/null';
  return trimmed.replace(/^[ab]\//, '');
}

/**
 * Checks if raw input looks like a unified diff. If the user pasted raw source code,
 * we automatically wrap it as a synthetic single-file unified diff so anyone can
 * put a code snippet on trial immediately.
 */
export function normalizeToUnifiedDiff(rawInput: string, fallbackFile = 'suspect.ts'): string {
  const text = rawInput.replace(/\r\n/g, '\n').trim();
  if (!text) return '';

  const hasDiffHeader =
    /^diff --git /m.test(text) ||
    (/^--- /m.test(text) && /^\+\+\+ /m.test(text)) ||
    /^@@ -\d+(,\d+)? \+\d+(,\d+)? @@/m.test(text);

  if (hasDiffHeader) {
    // If it starts directly with @@ (e.g., GitHub API patch snippet), add headers
    if (!/^--- /m.test(text) && !/^diff --git /m.test(text)) {
      return `diff --git a/${fallbackFile} b/${fallbackFile}\n--- a/${fallbackFile}\n+++ b/${fallbackFile}\n${text}`;
    }
    return text;
  }

  // Treat as raw pasted code snippet
  const lines = text.split('\n');
  const added = lines.map((line) => `+${line}`).join('\n');
  return [
    `diff --git a/${fallbackFile} b/${fallbackFile}`,
    'new file mode 100644',
    '--- /dev/null',
    `+++ b/${fallbackFile}`,
    `@@ -0,0 +1,${lines.length} @@`,
    added,
  ].join('\n');
}

export function parseUnifiedDiff(rawInput: string, maxChars = 60_000): ParsedDiff {
  const normalized = normalizeToUnifiedDiff(rawInput);
  if (!normalized) {
    return {
      files: [],
      totalAdditions: 0,
      totalDeletions: 0,
      ignoredFiles: [],
      truncated: false,
    };
  }

  let truncated = false;
  const workingText = normalized.length > maxChars ? ((truncated = true), normalized.slice(0, maxChars)) : normalized;
  const rawLines = workingText.split('\n');

  const files: ParsedDiffFile[] = [];
  const ignoredFiles: string[] = [];

  let currentFile: ParsedDiffFile | null = null;
  let currentHunk: ParsedDiffHunk | null = null;
  let oldLine = 0;
  let newLine = 0;

  const commitCurrentFile = () => {
    if (!currentFile) return;
    const effectivePath = currentFile.newPath !== '/dev/null' ? currentFile.newPath : currentFile.oldPath;
    if (shouldIgnorePath(effectivePath)) {
      currentFile.isIgnored = true;
      ignoredFiles.push(effectivePath);
    }
    files.push(currentFile);
    currentFile = null;
    currentHunk = null;
  };

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];

    if (line.startsWith('diff --git ')) {
      commitCurrentFile();
      const match = /^diff --git a\/(.+?) b\/(.+)$/.exec(line);
      const oldPath = match ? cleanDiffPath(match[1]) : 'unknown';
      const newPath = match ? cleanDiffPath(match[2]) : 'unknown';
      currentFile = {
        oldPath,
        newPath,
        status: 'modified',
        additions: 0,
        deletions: 0,
        isBinary: false,
        isIgnored: false,
        hunks: [],
      };
      continue;
    }

    if (line.startsWith('new file mode')) {
      if (currentFile) currentFile.status = 'added';
      continue;
    }

    if (line.startsWith('deleted file mode')) {
      if (currentFile) currentFile.status = 'deleted';
      continue;
    }

    if (line.startsWith('rename from ')) {
      if (currentFile) {
        currentFile.status = 'renamed';
        currentFile.oldPath = cleanDiffPath(line.slice('rename from '.length));
      }
      continue;
    }

    if (line.startsWith('rename to ')) {
      if (currentFile) {
        currentFile.status = 'renamed';
        currentFile.newPath = cleanDiffPath(line.slice('rename to '.length));
      }
      continue;
    }

    if (line.startsWith('Binary files ') || line.startsWith('GIT binary patch')) {
      if (currentFile) currentFile.isBinary = true;
      continue;
    }

    if (line.startsWith('--- ')) {
      const oldPath = cleanDiffPath(line.slice(4));
      if (!currentFile) {
        currentFile = {
          oldPath,
          newPath: oldPath,
          status: oldPath === '/dev/null' ? 'added' : 'modified',
          additions: 0,
          deletions: 0,
          isBinary: false,
          isIgnored: false,
          hunks: [],
        };
      } else {
        currentFile.oldPath = oldPath;
        if (oldPath === '/dev/null') currentFile.status = 'added';
      }
      continue;
    }

    if (line.startsWith('+++ ')) {
      const newPath = cleanDiffPath(line.slice(4));
      if (!currentFile) {
        currentFile = {
          oldPath: newPath,
          newPath,
          status: newPath === '/dev/null' ? 'deleted' : 'modified',
          additions: 0,
          deletions: 0,
          isBinary: false,
          isIgnored: false,
          hunks: [],
        };
      } else {
        currentFile.newPath = newPath;
        if (newPath === '/dev/null') currentFile.status = 'deleted';
      }
      continue;
    }

    const hunkMatch = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(line);
    if (hunkMatch) {
      if (!currentFile) {
        currentFile = {
          oldPath: 'suspect.ts',
          newPath: 'suspect.ts',
          status: 'modified',
          additions: 0,
          deletions: 0,
          isBinary: false,
          isIgnored: false,
          hunks: [],
        };
      }
      oldLine = Number.parseInt(hunkMatch[1], 10);
      newLine = Number.parseInt(hunkMatch[3], 10);
      currentHunk = {
        header: line,
        oldStart: oldLine,
        oldLines: hunkMatch[2] ? Number.parseInt(hunkMatch[2], 10) : 1,
        newStart: newLine,
        newLines: hunkMatch[4] ? Number.parseInt(hunkMatch[4], 10) : 1,
        lines: [],
      };
      currentFile.hunks.push(currentHunk);
      continue;
    }

    if (currentFile && currentHunk) {
      if (line.startsWith('\\ No newline at end of file')) {
        continue;
      }
      if (line.startsWith('+')) {
        const dl: DiffLine = {
          type: 'add',
          content: line.slice(1),
          oldLineNumber: null,
          newLineNumber: newLine,
        };
        currentHunk.lines.push(dl);
        currentFile.additions += 1;
        newLine += 1;
      } else if (line.startsWith('-')) {
        const dl: DiffLine = {
          type: 'del',
          content: line.slice(1),
          oldLineNumber: oldLine,
          newLineNumber: null,
        };
        currentHunk.lines.push(dl);
        currentFile.deletions += 1;
        oldLine += 1;
      } else if (line.startsWith(' ') || line === '') {
        const dl: DiffLine = {
          type: 'context',
          content: line.startsWith(' ') ? line.slice(1) : '',
          oldLineNumber: oldLine,
          newLineNumber: newLine,
        };
        currentHunk.lines.push(dl);
        oldLine += 1;
        newLine += 1;
      }
    }
  }

  commitCurrentFile();

  const activeFiles = files.filter((f) => !f.isIgnored);
  const totalAdditions = activeFiles.reduce((acc, f) => acc + f.additions, 0);
  const totalDeletions = activeFiles.reduce((acc, f) => acc + f.deletions, 0);

  return {
    files: activeFiles,
    totalAdditions,
    totalDeletions,
    ignoredFiles,
    truncated,
  };
}

export function formatHunkSnippet(
  hunk: ParsedDiffHunk,
  centerIndex: number,
  radius = 3,
): { snippet: string; lineStart: number; lineEnd: number } {
  const start = Math.max(0, centerIndex - radius);
  const end = Math.min(hunk.lines.length - 1, centerIndex + radius);
  const slice = hunk.lines.slice(start, end + 1);

  const lineNumbers = slice
    .map((l) => l.newLineNumber ?? l.oldLineNumber)
    .filter((n): n is number => n !== null);
  const lineStart = lineNumbers.length > 0 ? Math.min(...lineNumbers) : hunk.newStart;
  const lineEnd = lineNumbers.length > 0 ? Math.max(...lineNumbers) : lineStart;

  const snippet = slice
    .map((l) => {
      const prefix = l.type === 'add' ? '+' : l.type === 'del' ? '-' : ' ';
      const num = l.newLineNumber ?? l.oldLineNumber ?? 0;
      return `${String(num).padStart(4, ' ')} ${prefix} ${l.content}`;
    })
    .join('\n');

  return { snippet, lineStart, lineEnd };
}

export function buildCompactDiffSummary(parsed: ParsedDiff, maxChars = 10_000): string {
  const parts: string[] = [];
  let length = 0;

  for (const file of parsed.files) {
    if (file.isBinary) continue;
    const header = `=== FILE: ${file.newPath} (+${file.additions} / -${file.deletions}) ===`;
    parts.push(header);
    length += header.length + 1;

    for (const hunk of file.hunks) {
      const linesText = hunk.lines
        .map((l) => {
          const prefix = l.type === 'add' ? '+' : l.type === 'del' ? '-' : ' ';
          const num = l.newLineNumber ?? l.oldLineNumber ?? '';
          return `${num}:${prefix}${l.content}`;
        })
        .join('\n');
      const block = `${hunk.header}\n${linesText}`;
      if (length + block.length > maxChars) {
        parts.push('... [diff truncated for courtroom token budget] ...');
        return parts.join('\n');
      }
      parts.push(block);
      length += block.length + 1;
    }
  }

  return parts.join('\n');
}
