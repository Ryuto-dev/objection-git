import type { CaseInput } from './types.js';

export type ParsedGitHubTarget =
  | { type: 'pr'; owner: string; repo: string; pullNumber: number; url: string }
  | { type: 'commit'; owner: string; repo: string; sha: string; url: string };

export function parseGitHubUrl(input: string): ParsedGitHubTarget | null {
  const trimmed = input.trim();

  // Shorthand: owner/repo#123
  const shorthandPr = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)#(\d+)$/.exec(trimmed);
  if (shorthandPr) {
    const [, owner, repo, num] = shorthandPr;
    return {
      type: 'pr',
      owner,
      repo,
      pullNumber: Number.parseInt(num, 10),
      url: `https://github.com/${owner}/${repo}/pull/${num}`,
    };
  }

  // Shorthand: owner/repo@sha
  const shorthandCommit = /^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)@([0-9a-fA-F]{7,40})$/.exec(trimmed);
  if (shorthandCommit) {
    const [, owner, repo, sha] = shorthandCommit;
    return {
      type: 'commit',
      owner,
      repo,
      sha,
      url: `https://github.com/${owner}/${repo}/commit/${sha}`,
    };
  }

  // Full GitHub PR URL
  const prMatch = /github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/pull\/(\d+)/i.exec(trimmed);
  if (prMatch) {
    const [, owner, repo, num] = prMatch;
    return {
      type: 'pr',
      owner,
      repo,
      pullNumber: Number.parseInt(num, 10),
      url: `https://github.com/${owner}/${repo}/pull/${num}`,
    };
  }

  // Full GitHub Commit URL
  const commitMatch = /github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/commit\/([0-9a-fA-F]{7,40})/i.exec(trimmed);
  if (commitMatch) {
    const [, owner, repo, sha] = commitMatch;
    return {
      type: 'commit',
      owner,
      repo,
      sha,
      url: `https://github.com/${owner}/${repo}/commit/${sha}`,
    };
  }

  return null;
}

interface GitHubFilePatch {
  filename: string;
  previous_filename?: string;
  status: string;
  patch?: string;
}

function filesToUnifiedDiff(files: GitHubFilePatch[]): string {
  const chunks: string[] = [];
  for (const file of files) {
    if (!file.patch) continue;
    const oldPath = file.status === 'added' ? '/dev/null' : `a/${file.previous_filename ?? file.filename}`;
    const newPath = file.status === 'removed' ? '/dev/null' : `b/${file.filename}`;
    chunks.push(
      `diff --git a/${file.previous_filename ?? file.filename} b/${file.filename}`,
      `--- ${oldPath}`,
      `+++ ${newPath}`,
      file.patch,
    );
  }
  return chunks.join('\n');
}

export async function fetchGitHubCase(
  targetInput: string,
  options?: { githubToken?: string; fetchImpl?: typeof fetch },
): Promise<CaseInput> {
  const target = parseGitHubUrl(targetInput);
  if (!target) {
    throw new Error(
      'Invalid GitHub URL. Use a PR link (github.com/owner/repo/pull/123), commit link, or owner/repo#123.',
    );
  }

  const doFetch = options?.fetchImpl ?? fetch;
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (options?.githubToken) {
    headers.Authorization = `Bearer ${options.githubToken}`;
  }

  if (target.type === 'pr') {
    const [prRes, filesRes] = await Promise.all([
      doFetch(`https://api.github.com/repos/${target.owner}/${target.repo}/pulls/${target.pullNumber}`, { headers }),
      doFetch(
        `https://api.github.com/repos/${target.owner}/${target.repo}/pulls/${target.pullNumber}/files?per_page=30`,
        { headers },
      ),
    ]);

    if (!prRes.ok) {
      const rateHint = prRes.status === 403 ? ' (GitHub API rate limit reached; add a token or paste diff directly)' : '';
      throw new Error(`Failed to fetch PR #${target.pullNumber}: HTTP ${prRes.status}${rateHint}`);
    }
    if (!filesRes.ok) {
      throw new Error(`Failed to fetch PR files: HTTP ${filesRes.status}`);
    }

    const prData = (await prRes.json()) as {
      title?: string;
      user?: { login?: string };
      head?: { ref?: string };
    };
    const filesData = (await filesRes.json()) as GitHubFilePatch[];
    const diff = filesToUnifiedDiff(filesData);

    if (!diff.trim()) {
      throw new Error('This PR has no textual diff patches available to put on trial.');
    }

    return {
      source: 'github_pr',
      title: prData.title || `PR #${target.pullNumber}`,
      repoName: `${target.owner}/${target.repo}`,
      refLabel: `PR #${target.pullNumber}${prData.head?.ref ? ` (${prData.head.ref})` : ''}`,
      author: prData.user?.login ?? 'unknown-dev',
      commitMessage: prData.title || `PR #${target.pullNumber}`,
      url: target.url,
      diff,
    };
  }

  // Commit fetch
  const commitRes = await doFetch(
    `https://api.github.com/repos/${target.owner}/${target.repo}/commits/${target.sha}`,
    { headers },
  );
  if (!commitRes.ok) {
    const rateHint = commitRes.status === 403 ? ' (GitHub API rate limit reached; add a token or paste diff directly)' : '';
    throw new Error(`Failed to fetch commit ${target.sha.slice(0, 7)}: HTTP ${commitRes.status}${rateHint}`);
  }

  const commitData = (await commitRes.json()) as {
    sha: string;
    commit?: { message?: string; author?: { name?: string } };
    author?: { login?: string };
    files?: GitHubFilePatch[];
  };

  const diff = filesToUnifiedDiff(commitData.files ?? []);
  if (!diff.trim()) {
    throw new Error('This commit has no textual diff patches available to put on trial.');
  }

  const firstLine = (commitData.commit?.message ?? '').split('\n')[0] || commitData.sha.slice(0, 7);
  return {
    source: 'github_commit',
    title: firstLine,
    repoName: `${target.owner}/${target.repo}`,
    refLabel: commitData.sha.slice(0, 7),
    author: commitData.author?.login ?? commitData.commit?.author?.name ?? 'unknown-dev',
    commitMessage: firstLine,
    url: target.url,
    diff,
  };
}
