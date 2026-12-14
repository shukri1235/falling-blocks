// Stop hook: blocks Claude from finishing while typecheck, tests or lint fail.
// Exit code 2 = "don't stop", and whatever is on stderr goes back to Claude as the reason.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const checks = [
  ['Typecheck', 'npm run typecheck'],
  ['Tests', 'npm test'],
  ['Lint', 'npm run lint'],
];

const failures = [];
for (const [name, cmd] of checks) {
  // shell: true is needed on Windows, where npm is really npm.cmd
  const r = spawnSync(cmd, { cwd: root, shell: true, encoding: 'utf8' });
  if (r.status !== 0) {
    const output = `${r.stdout ?? ''}${r.stderr ?? ''}`.slice(-3000);
    failures.push(`${name} failed (${cmd}):\n${output}`);
  }
}

if (failures.length > 0) {
  process.stderr.write(`Fix these before finishing:\n\n${failures.join('\n\n')}`);
  process.exit(2);
}
