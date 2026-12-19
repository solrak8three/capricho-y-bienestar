import { esc, ctaBand, crumbs } from '../components.mjs';

export function treatmentsIndex({ site, treatments }) {
  return {
    path: 'tratamientos/',
    title: 'Tratamientos de estética en Valencia',
    description: 'Tratamientos de estética facial y corporal en Valencia: INDIBA, luz pulsada, cabina, Dermapen, quiromasaje, manicura y pedicura, lifting de cejas y pestañas.',
    section: 'tratamientos',
    body: ({ href }) => `
    <section class="page-head">
      <div class="wrap">
        ${crumbs([{ label: 'Inicio', href: href('') }, { label: 'Tratamientos' }])}
        <span class="eyebrow">Tratamientos</span>
        <h1>Tratamientos por disciplina</h1>
      </div>
    </section>
    <section class="flush">
      <div class="wrap services">
        ${treatments
          .map(
            (t) => `<article>
          <h3><a href="${href(`tratamientos/${t.slug}/`)}">${esc(t.name)}</a></h3>
          <p>${esc(t.summary)}</p>
          <a class="more" href="${href(`tratamientos/${t.slug}/`)}">Más información</a>
        </article>`,
          )
          .join('\n        ')}
      </div>
    </section>
${ctaBand({ site })}`,
  };
}
