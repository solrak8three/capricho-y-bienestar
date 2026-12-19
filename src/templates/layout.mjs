import { esc, header, footer, instagramUrl, mobileBar } from './components.mjs';

// Datos del negocio para buscadores (schema.org).
const businessSchema = (site) => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BeautySalon',
    '@id': `${site.url}/#negocio`,
    name: site.fullName,
    description: site.description,
    url: `${site.url}/`,
    telephone: `+${site.whatsapp}`,
    image: `${site.url}/assets/img/fotos/terapeuta.jpg`,
    logo: `${site.url}/assets/img/logo.png`,
    address: { '@type': 'PostalAddress', ...site.postalAddress },
    sameAs: [instagramUrl(site)],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
};

// Envoltorio común de todas las páginas: <head>, cabecera, contenido y pie.
export function layout({ site, treatments, page, body }) {
  const depth = page.path.split('/').filter(Boolean).length;
  const prefix = page.rootRelative ? '/' : depth === 0 ? './' : '../'.repeat(depth);
  const href = (p) => prefix + p;
  const title = page.title ? `${page.title} · ${site.name}` : `${site.name} · ${site.tagline}`;
  const description = page.description ?? site.description;
  const canonical = `${site.url}/${page.path}`;

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="${href('assets/img/favicon.jpg')}">
  <link rel="stylesheet" href="${href('assets/css/style.css')}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${site.url}/assets/img/compartir.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Cristina realizando un tratamiento facial en Capricho">
  <meta name="twitter:card" content="summary_large_image">
  ${page.noindex ? '<meta name="robots" content="noindex">' : ''}${page.businessSchema ? businessSchema(site) : ''}
</head>
<body>
  <a class="skip" href="#contenido">Ir al contenido</a>
  ${header({ site, href, section: page.section, treatment: page.treatment })}
  <main id="contenido">
${typeof body === 'function' ? body({ href }) : body}
  </main>
  ${footer({ site, href, treatments, treatment: page.treatment })}
  ${mobileBar({ site, treatment: page.treatment })}
</body>
</html>
`;
}
