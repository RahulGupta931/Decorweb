/* npm run catalogue — run it with the site running (npm run dev, or npm start after a build) whenever products or photos change.
   1. small JPEG copies of each product's main photo in public/images/print/ (the PDF sheet uses them; full photos made a 15 MB file)
   2. prints /catalog/ with Chrome to public/arsha-export-catalogue.pdf, the file phones and tablets download
   URL=… picks another address, CHROME=… another Chrome. */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';

const url = process.env.URL ?? 'http://localhost:3000/catalog/';
const out = 'public/arsha-export-catalogue.pdf';
const chrome = process.env.CHROME ?? [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(existsSync);
if (!chrome) throw new Error('Chrome not found: set CHROME to its path');
try { await fetch(url); } catch { throw new Error(`Nothing answers at ${url}: start the site first (npm run dev)`); }

mkdirSync('public/images/print', { recursive: true });
for (const f of readdirSync('public/images').filter(f => /-1\.(webp|jpg|png)$/.test(f))) {
  const to = `public/images/print/${f.replace(/\.\w+$/, '.jpg')}`;
  await sharp(`public/images/${f}`).resize(480, 480, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(to);
}

// the virtual time budget lets the page hydrate and draw its line figures before printing
execFileSync(chrome, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=20000', `--print-to-pdf=${resolve(out)}`, url], { stdio: 'ignore' });
console.log(`${out}: ${(statSync(out).size / 1024).toFixed(0)} KB`);
