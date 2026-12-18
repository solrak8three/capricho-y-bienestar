import { instagramUrl, ctaBand, crumbs } from '../components.mjs';

export function gallery({ site, photos }) {
  return {
    path: 'galeria/',
    title: 'Galería',
    description: 'Galería de fotos de Capricho: tratamientos faciales, corporales y masajes en Extramurs, Valencia.',
    section: 'galeria',
    body: ({ href }) => `
    <section class="page-head">
      <div class="wrap">
        ${crumbs([{ label: 'Inicio', href: href('') }, { label: 'Galería' }])}
        <span class="eyebrow">Galería</span>
        <h1>Un vistazo a Capricho</h1>
        <p class="credit">Fotografías: ${site.photoCredit}</p>
      </div>
    </section>
    <section class="flush">
      <div class="wrap gallery">
        ${photos
          .map(
            (name) => `<a href="${href(`assets/img/fotos/${name}.jpg`)}"><img src="${href(`assets/img/mini/${name}.jpg`)}" loading="lazy" width="720" height="576" alt="Tratamiento de estética en Capricho"></a>`,
          )
          .join('\n        ')}
      </div>
      <p class="more-ig"><a class="btn ghost" href="${instagramUrl(site)}" target="_blank" rel="noopener">Ver más en Instagram</a></p>
    </section>
${ctaBand({ site })}`,
  };
}
