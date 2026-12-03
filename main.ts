import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '2/5 stars: tuna punctual, laptop preheated; my human closes doors for Zoom, yet objects when I zoom at 3am.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
