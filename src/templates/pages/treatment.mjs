import { esc, ctaBand, crumbs, photo } from '../components.mjs';

export function treatmentPage({ site, treatment: t, photoSize }) {
  return {
    path: `tratamientos/${t.slug}/`,
    title: t.seoTitle,
    description: t.seoDescription,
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
        <h1>${esc(t.heading)}</h1>
      </div>
    </section>
    <section class="flush">
      <div class="wrap">
        ${t.image ? `<figure class="photo">${photo({ href, name: t.image, size: photoSize(t.image), alt: `${t.name} en Capricho` })}</figure>` : ''}
        <div class="prose">
          ${t.intro.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
        ${
          t.lists.length
            ? `<div class="twocol spaced">${t.lists
                .map((l) => `<div><h2>${esc(l.title)}</h2><ul>${l.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>`)
                .join('')}</div>`
            : ''
        }
        ${
          t.sections.length
            ? `<div class="services spaced">${t.sections
                .map((s) => `<article><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p></article>`)
                .join('\n        ')}</div>`
            : ''
        }
        ${t.closing ? `<div class="prose spaced"><p>${esc(t.closing)}</p></div>` : ''}
      </div>
    </section>
${ctaBand({ site, treatment: t })}`,
  };
}
