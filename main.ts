import { cp, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const output = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
await mkdir(output, { recursive: true });
for (const name of ['game', 'screenshots']) {
  await cp(new URL(`./${name}`, import.meta.url), resolve(output, name), { recursive: true, force: true });
}
await cp(new URL('./dossier.json', import.meta.url), resolve(output, 'dossier.json'), { force: true });
