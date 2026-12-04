import { execFileSync } from 'node:child_process';
import path from 'node:path';
import type { CaseInput } from '@objection-git/core';

function runGit(args: string[], cwd: string): string {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    maxBuffer: 15 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

function safeRunGit(args: string[], cwd: string): string {
  try {
    return runGit(args, cwd).trim();
  } catch {
    return '';
  }
}

export function collectLocalGitCase(options: {
  cwd: string;
  staged?: boolean;
  commit?: string;
  range?: string;
}): CaseInput {
  const { cwd, staged, commit, range } = options;

  const isRepo = safeRunGit(['rev-parse', '--is-inside-work-tree'], cwd);
  if (isRepo !== 'true') {
    throw new Error(`Not inside a Git repository: ${cwd}`);
  }

  const topLevel = safeRunGit(['rev-parse', '--show-toplevel'], cwd) || cwd;
  const repoName = path.basename(topLevel);
  const branch = safeRunGit(['rev-parse', '--abbrev-ref', 'HEAD'], cwd) || 'HEAD';
  const defaultAuthor = safeRunGit(['config', 'user.name'], cwd) || 'local-dev';

  let diff = '';
  let refLabel = branch;
  let commitMessage = '';
  let author = defaultAuthor;
  let title = '';

  if (commit) {
    diff = runGit(['show', '--format=', '--patch', commit], cwd);
    commitMessage = safeRunGit(['show', '-s', '--format=%s', commit], cwd) || commit;
    author = safeRunGit(['show', '-s', '--format=%an', commit], cwd) || defaultAuthor;
    refLabel = safeRunGit(['rev-parse', '--short', commit], cwd) || commit;
    title = commitMessage;
  } else if (range) {
    diff = runGit(['diff', range], cwd);
    refLabel = range;
    commitMessage = `Diff ${range}`;
    title = `Branch Diff (${range})`;
  } else if (staged) {
    diff = runGit(['diff', '--cached'], cwd);
    refLabel = `${branch} (staged)`;
    commitMessage = 'Staged working tree changes';
    title = `Staged Changes on ${branch}`;
  } else {
    // Auto mode: prefer unstaged/staged working changes; fall back to latest HEAD commit
    const workingDiff = safeRunGit(['diff', 'HEAD'], cwd) || safeRunGit(['diff'], cwd);
    if (workingDiff) {
      diff = workingDiff;
      refLabel = `${branch} (working-tree)`;
      commitMessage = 'Uncommitted working tree changes';
      title = `Working Tree on ${branch}`;
    } else {
      diff = runGit(['show', '--format=', '--patch', 'HEAD'], cwd);
      commitMessage = safeRunGit(['show', '-s', '--format=%s', 'HEAD'], cwd) || 'HEAD';
      author = safeRunGit(['show', '-s', '--format=%an', 'HEAD'], cwd) || defaultAuthor;
      refLabel = safeRunGit(['rev-parse', '--short', 'HEAD'], cwd) || 'HEAD';
      title = commitMessage;
    }
  }

  if (!diff.trim()) {
    throw new Error('No textual diff found to put on trial. Make a code change or pass --commit / --range.');
  }

  return {
    source: 'local_git',
    title,
    repoName,
    refLabel,
    author,
    commitMessage,
    diff,
  };
}
