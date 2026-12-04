#!/usr/bin/env node
import {
  buildOfflineTrialScript,
  fetchGitHubCase,
  formatPrCommentMarkdown,
} from '@objection-git/core';
import { CLI_HELP_TEXT, parseCliArgs } from './args.js';
import { collectLocalGitCase } from './gitCollector.js';
import { startLocalCourtroomServer } from './server.js';
import { renderTerminalCourtroom } from './terminalCourt.js';

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));

  if (opts.help) {
    console.log(CLI_HELP_TEXT.trim());
    return;
  }

  if (opts.version) {
    console.log('objection-git v1.0.0');
    return;
  }

  const caseInput = opts.pr
    ? await fetchGitHubCase(opts.pr, { githubToken: process.env.GITHUB_TOKEN })
    : collectLocalGitCase({
        cwd: opts.cwd,
        staged: opts.staged,
        commit: opts.commit,
        range: opts.range,
      });

  if (opts.ci || opts.markdown) {
    const script = buildOfflineTrialScript(caseInput, opts.lang);
    if (opts.markdown) {
      console.log(formatPrCommentMarkdown(script));
    } else {
      console.log(renderTerminalCourtroom(script));
    }

    if (opts.failOnGuilty && script.verdict.verdict === 'GUILTY') {
      process.exitCode = 1;
    }
    return;
  }

  const { url } = await startLocalCourtroomServer({
    caseInput,
    port: opts.port,
    noOpen: opts.noOpen,
  });

  console.log(`\n⚖️  Objection.git pixel courtroom is live at: ${url}`);
  console.log(`   Target: ${caseInput.repoName} · ${caseInput.refLabel}`);
  console.log('   Press Ctrl+C to adjourn court.\n');
}

main().catch((err) => {
  console.error(`\n❌ Objection.git failed: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exitCode = 1;
});
