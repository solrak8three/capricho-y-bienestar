import { esc } from './components.mjs';

// GitHub Pages no permite redirecciones 301: la página antigua lleva a la nueva con meta refresh.
export function redirectPage({ site, from, to }) {
  const target = esc('../'.repeat(from.split('/').filter(Boolean).length) + to);
  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Esta página ha cambiado de dirección · ${esc(site.name)}</title>
  <meta http-equiv="refresh" content="0; url=${target}">
  <link rel="canonical" href="${esc(`${site.url}/${to}`)}">
</head>
<body>
  <p>Esta página ha cambiado de dirección. <a href="${target}">Ir a la página nueva</a></p>
</body>
</html>
`;
}
