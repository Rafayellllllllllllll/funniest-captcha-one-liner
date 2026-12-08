// Writes one CAPTCHA line spoken by the challenge to the human, to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Select all squares with a bus. Take your time. I have all day, and I will keep the little green check just out of reach until you click the one you skipped.");
