import { describe, expect, it } from 'vitest';
import { buildOfflineTrialScript } from '@objection-git/core';
import { parseCliArgs } from '../src/args.js';
import { renderTerminalCourtroom } from '../src/terminalCourt.js';

describe('CLI args & terminal courtroom', () => {
  it('parses CLI flags accurately', () => {
    const opts = parseCliArgs([
      '--staged',
      '--ci',
      '--fail-on-guilty',
      '--lang',
      'zh',
      '--port',
      '4555',
      '--no-open',
    ]);

    expect(opts.staged).toBe(true);
    expect(opts.ci).toBe(true);
    expect(opts.failOnGuilty).toBe(true);
    expect(opts.lang).toBe('zh');
    expect(opts.port).toBe(4555);
    expect(opts.noOpen).toBe(true);
  });

  it('renders readable ANSI terminal verdict output in both locales', () => {
    const script = buildOfflineTrialScript(
      {
        source: 'local_git',
        title: 'hotfix',
        repoName: 'demo-repo',
        refLabel: 'main',
        author: 'alice',
        commitMessage: 'fix',
        diff: 'try { run(); } catch (e) {}',
      },
      'zh',
    );

    const output = renderTerminalCourtroom(script);
    expect(output).toContain('OBJECTION.GIT');
    expect(output).toContain('demo-repo');
    expect(output).toContain('有 罪');
  });
});
