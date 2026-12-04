import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const webDist = path.resolve(__dirname, '../../web/dist');
const cliPublic = path.resolve(__dirname, '../public');

if (fs.existsSync(webDist)) {
  fs.rmSync(cliPublic, { recursive: true, force: true });
  fs.cpSync(webDist, cliPublic, { recursive: true });
  console.log(`[objection-git] Synced web build to ${cliPublic}`);
} else {
  console.warn('[objection-git] Warning: packages/web/dist not found, skipping static sync.');
}
