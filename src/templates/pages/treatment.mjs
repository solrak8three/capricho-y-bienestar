import { esc, ctaBand, crumbs } from '../components.mjs';

export function treatmentPage({ site, treatment: t }) {
  return {
    path: `tratamientos/${t.slug}/`,
    title: t.name,
    description: t.summary.slice(0, 160),
    section: 'tratamientos',
    treatment: t,
    body: ({ href }) => `
    <section class="page-head">
      <div class="wrap">
        ${crumbs([
          { label: 'Inicio', href: href('') },
          { label: 'Tratamientos', href: href('tratamientos/') },
          { label: t.name },
        ])}
        <span class="eyebrow">Tratamientos</span>
        <h1>${esc(t.heading)}</h1>
      </div>
    </section>
    <section class="flush">
      <div class="wrap">
        ${t.image ? `<figure class="photo"><img src="${href(`assets/img/fotos/${t.image}.jpg`)}" width="1600" height="1280" alt="${esc(t.name)} en Capricho"></figure>` : ''}
        <div class="prose">
          ${t.intro.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
        ${
          t.lists.length
            ? `<div class="twocol spaced">${t.lists
                .map((l) => `<div><h3>${esc(l.title)}</h3><ul>${l.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`)
                .join('')}</div>`
            : ''
        }
        ${
          t.sections.length
            ? `<div class="services spaced">${t.sections
                .map((s) => `<article><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`)
                .join('\n        ')}</div>`
            : ''
        }
        ${t.closing ? `<div class="prose spaced"><p>${esc(t.closing)}</p></div>` : ''}
      </div>
    </section>
${ctaBand({ site, treatment: t })}`,
  };
}
