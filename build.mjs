import { cpSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'site');
const OUT = path.join(ROOT, 'public');

const SKIP = new Set([
  'api',
  'dev',
  'node_modules',
  '.vercel',
  '.gitignore',
  '.vercelignore',
  '.env',
  '.env.local',
  'CONTRACT.md',
  'package.json',
  'package-lock.json',
  'vercel.json',
]);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

cpSync(SRC, OUT, {
  recursive: true,
  filter: (srcPath) => {
    const rel = path.relative(SRC, srcPath);
    if (!rel) return true;
    const top = rel.split(path.sep)[0];
    return !SKIP.has(top);
  },
});

console.log('[build] Copied site static assets into public/');
