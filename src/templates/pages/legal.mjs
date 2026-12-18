import { crumbs } from '../components.mjs';

export function legalPage({ slug, title, html }) {
  return {
    path: `${slug}/`,
    title,
    section: 'legal',
    body: ({ href }) => `
    <section class="page-head">
      <div class="wrap">
        ${crumbs([{ label: 'Inicio', href: href('') }, { label: title }])}
        <h1>${title}</h1>
      </div>
    </section>
    <section class="flush">
      <div class="wrap prose">
${html}
      </div>
    </section>`,
  };
}
