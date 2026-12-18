// Regressietest SIM-358: Vite in package-lock.json moet >= 8.3.7 zijn (CVE-2026-140097, GHSA-p4f5-76q4-ffq7).
// Gebruik: node tools/check-vite-version.mjs [pad-naar-lockfile]
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const MIN = [8, 3, 7];
const lockPad = process.argv[2] ?? fileURLToPath(new URL('../package-lock.json', import.meta.url));
const lock = JSON.parse(readFileSync(lockPad, 'utf8'));
const versie = lock.packages?.['node_modules/vite']?.version;

if (!versie) {
  console.error('FOUT: node_modules/vite ontbreekt in lockfile');
  process.exit(1);
}
const delen = versie.split('-')[0].split('.').map(Number);
for (let i = 0; i < 3; i++) {
  if (delen[i] > MIN[i]) break;
  if (delen[i] < MIN[i]) {
    console.error(`ROOD: lockfile-Vite ${versie} < ${MIN.join('.')} (CVE-2026-140097)`);
    process.exit(1);
  }
}
console.log(`GROEN: lockfile-Vite ${versie} >= ${MIN.join('.')}`);
