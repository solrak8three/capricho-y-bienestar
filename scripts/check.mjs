// Comprueba docs/ antes de publicar: enlaces, imágenes, títulos, datos estructurados y sitemap.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
const site = JSON.parse(readFileSync(join(ROOT, 'src/content/site.json'), 'utf8'));
const errors = [];

const isFile = (path) => existsSync(path) && statSync(path).isFile();
const served = (path) => isFile(path) || isFile(join(path, 'index.html'));
const pages = readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('.html'));
if (!pages.includes('index.html')) errors.push('falta la portada');

const titles = new Map();
for (const page of pages) {
  const html = readFileSync(join(OUT, page), 'utf8');
  const fail = (message) => errors.push(`${page}: ${message}`);

  const title = html.match(/<title>(.+?)<\/title>/)?.[1];
  if (!title) fail('sin título');

  const isRedirect = html.includes('http-equiv="refresh"');
  if (!isRedirect) {
    if (titles.has(title)) fail(`título repetido en ${titles.get(title)}`);
    titles.set(title, page);
    if (!/<meta name="description" content="[^"]+">/.test(html)) fail('sin descripción');
    if ((html.match(/<h1[ >]/g) ?? []).length !== 1) fail('debe tener un solo h1');
  }
  if (/>\s*(undefined|null|NaN)\s*<|="(undefined|null|NaN)"|undefined/.test(html)) fail('hay un dato sin rellenar');

  const refs = [...html.matchAll(/(?:href|src|srcset)="([^"]*)"/g)].map((m) => m[1]);
  const refresh = html.match(/content="0; url=([^"]+)"/)?.[1];
  if (refresh) refs.push(refresh);
  for (const ref of refs) {
    if (/^(https?:|tel:|mailto:|#)/.test(ref)) continue;
    const path = decodeURIComponent(ref.split(/[?#]/)[0]);
    const target = path.startsWith('/') ? join(OUT, path) : join(OUT, dirname(page), path);
    if (relative(OUT, target).startsWith('..') || !served(target)) fail(`enlace roto: ${ref}`);
  }

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(json); } catch { fail('datos estructurados no válidos'); }
  }
}

const urls = [...readFileSync(join(OUT, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
for (const url of urls) {
  if (!url.startsWith(`${site.url}/`) || !served(join(OUT, url.slice(site.url.length)))) errors.push(`sitemap: ${url} no existe`);
}

if (errors.length) {
  console.error(`${errors.length} errores:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`${pages.length} páginas y ${urls.length} direcciones del sitemap comprobadas`);
