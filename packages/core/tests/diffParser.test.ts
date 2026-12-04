import { describe, expect, it } from 'vitest';
import { normalizeToUnifiedDiff, parseUnifiedDiff } from '@objection-git/core';

describe('diffParser', () => {
  it('parses multi-file unified git diff with accurate line numbers', () => {
    const diff = `diff --git a/src/app.ts b/src/app.ts
index 1111111..2222222 100644
--- a/src/app.ts
+++ b/src/app.ts
@@ -10,3 +10,5 @@ export function run() {
   const a = 1;
-  return a;
+  console.log(a);
+  return a + 1;
 }
diff --git a/pnpm-lock.yaml b/pnpm-lock.yaml
--- a/pnpm-lock.yaml
+++ b/pnpm-lock.yaml
@@ -1,1 +1,2 @@
 lockfileVersion: '9.0'
+extra: true`;

    const parsed = parseUnifiedDiff(diff);
    expect(parsed.files).toHaveLength(1);
    expect(parsed.ignoredFiles).toEqual(['pnpm-lock.yaml']);
    expect(parsed.files[0].newPath).toBe('src/app.ts');
    expect(parsed.totalAdditions).toBe(2);
    expect(parsed.totalDeletions).toBe(1);

    const addedLines = parsed.files[0].hunks[0].lines.filter((l) => l.type === 'add');
    expect(addedLines.map((l) => l.newLineNumber)).toEqual([11, 12]);
  });

  it('automatically wraps raw pasted code snippets into a synthetic unified diff', () => {
    const rawSnippet = `function foo() {\n  eval("1+1");\n}`;
    const normalized = normalizeToUnifiedDiff(rawSnippet, 'pasted.ts');
    expect(normalized).toContain('+++ b/pasted.ts');

    const parsed = parseUnifiedDiff(rawSnippet);
    expect(parsed.files).toHaveLength(1);
    expect(parsed.totalAdditions).toBe(3);
  });

  it('marks large diffs as truncated when exceeding maxChars', () => {
    const huge = `diff --git a/a.ts b/a.ts\n--- a/a.ts\n+++ b/a.ts\n@@ -1,1 +1,200 @@\n${'+const x = 1;\n'.repeat(200)}`;
    const parsed = parseUnifiedDiff(huge, 300);
    expect(parsed.truncated).toBe(true);
  });
});
