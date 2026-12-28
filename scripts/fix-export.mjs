// Runs after `next build`. On Windows, Next (seen in 16.5.1 and 16.5.3) saves the prefetch files of a static export as
// __next.about/__PAGE__.txt, while the site asks for __next.about.__PAGE__.txt: every link then logs a 404.
// Give them the right names. Does nothing where Next already did.
// shortcut: remove this file and its call in package.json once Next fixes convertSegmentPathToStaticExportFilename on Windows
import { existsSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join, sep } from 'node:path';

const OUT = 'out';
const wrong = readdirSync(OUT, { recursive: true, withFileTypes: true })
  .filter(d => d.isDirectory() && d.name.startsWith('__next.'))
  .map(d => join(d.parentPath, d.name));
let moved = 0;
for (const dir of wrong) {
  for (const f of readdirSync(dir, { recursive: true, withFileTypes: true }).filter(d => d.isFile())) {
    const from = join(f.parentPath, f.name), to = dir + from.slice(dir.length).replaceAll(sep, '.');
    if (existsSync(to)) throw new Error(`fix-export: ${to} already exists`);
    renameSync(from, to);
    moved++;
  }
  rmSync(dir, { recursive: true });
}
console.log(`fix-export: renamed ${moved} prefetch files`);
