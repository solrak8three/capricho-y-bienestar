// Genera el sitio estático en docs/ a partir de src/. Sin dependencias: solo Node.
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { jpegSize } from './jpeg-size.mjs';
import { layout } from '../src/templates/layout.mjs';
import { redirectPage } from '../src/templates/redirect.mjs';
import { home } from '../src/templates/pages/home.mjs';
import { treatmentsIndex } from '../src/templates/pages/treatments-index.mjs';
import { treatmentPage } from '../src/templates/pages/treatment.mjs';
import { gallery } from '../src/templates/pages/gallery.mjs';
import { contact } from '../src/templates/pages/contact.mjs';
import { legalPage } from '../src/templates/pages/legal.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'docs');

const readJson = async (name) => JSON.parse(await readFile(join(SRC, 'content', name), 'utf8'));
const readText = (path) => readFile(join(SRC, path), 'utf8');

const site = await readJson('site.json');
const treatments = await readJson('treatments.json');
const reviews = await readJson('reviews.json');
const redirects = await readJson('redirects.json');
const photos = (await readdir(join(SRC, 'assets/img/fotos')))
  .filter((f) => f.endsWith('.jpg'))
  .map((f) => f.replace('.jpg', ''))
  .sort();
const photoSize = (name) => jpegSize(join(SRC, 'assets/img/fotos', `${name}.jpg`));

const LEGAL = [
  { slug: 'aviso-legal', title: 'Aviso legal' },
  { slug: 'politica-privacidad', title: 'Política de privacidad' },
  { slug: 'politica-cookies', title: 'Política de cookies' },
];

const pages = [
  home({ site, treatments, reviews, photoSize }),
  treatmentsIndex({ site, treatments }),
  ...treatments.map((treatment) => treatmentPage({ site, treatment, photoSize })),
  gallery({ site, photos }),
  contact({ site }),
  ...(await Promise.all(
    LEGAL.map(async (l) => legalPage({ ...l, html: await readText(`content/legal/${l.slug}.html`) })),
  )),
];

const notFound = {
  path: '',
  file: '404.html',
  title: 'Página no encontrada',
  noindex: true,
  rootRelative: true,
  body: `<section><div class="wrap prose"><h1>Página no encontrada</h1><p>La página que buscas no existe o ha cambiado de sitio.</p><p><a href="/">Volver al inicio</a></p></div></section>`,
};

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });
await cp(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });

for (const page of [...pages, notFound]) {
  const file = join(OUT, page.file ?? `${page.path}index.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, layout({ site, treatments, page, body: page.body }));
}

for (const [from, to] of Object.entries(redirects)) {
  if (!pages.some((p) => p.path === to)) throw new Error(`Redirección a una página que no existe: ${to}`);
  if (pages.some((p) => p.path === from)) throw new Error(`La redirección pisaría una página: ${from}`);
  await mkdir(join(OUT, from), { recursive: true });
  await writeFile(join(OUT, from, 'index.html'), redirectPage({ site, from, to }));
}

const urls = pages.map((p) => `  <url><loc>${site.url}/${p.path}</loc></url>`).join('\n');
await writeFile(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
await writeFile(join(OUT, '.nojekyll'), '');
await writeFile(join(OUT, 'CNAME'), `${new URL(site.url).hostname}\n`);

console.log(`${pages.length + 1} páginas generadas en docs/`);
