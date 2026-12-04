import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'Tokens of Appreciation 💸';

const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0 || chars < 1 || chars > 140) {
  throw new Error(`Entry must be 1..140 non-whitespace chars, got ${chars}`);
}
const LINE_BREAKS = [0x0a, 0x0d, 0x2028, 0x2029].map((c) => String.fromCharCode(c));
if (LINE_BREAKS.some((c) => ENTRY.includes(c))) {
  throw new Error('Entry must be a single line');
}
const bytes = Buffer.byteLength(ENTRY, 'utf8');
if (bytes < 1 || bytes > 140) {
  throw new Error(`Entry must be 1..140 UTF-8 bytes, got ${bytes}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outFile = join(outDir, 'entry.txt');
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, { encoding: 'utf8', mode: 0o644 });
chmodSync(outFile, 0o644); // mode above only applies on creation and is masked by umask

console.log(`Wrote "${ENTRY}" (${chars} chars, ${bytes} bytes) to ${outFile}`);
