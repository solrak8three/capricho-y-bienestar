import { instagramUrl, esc, whatsappUrl, crumbs } from '../components.mjs';

export function contact({ site }) {
  return {
    path: 'contacto/',
    title: 'Contacto y dirección en Extramurs, Valencia',
    description: 'Contacta con Capricho por WhatsApp para pedir cita. Calle Marqués de Zenete, 23, Extramurs, Valencia.',
    section: 'contacto',
    businessSchema: true,
    body: ({ href }) => `
    <section class="page-head">
      <div class="wrap">
        ${crumbs([{ label: 'Inicio', href: href('') }, { label: 'Contacto' }])}
        <span class="eyebrow">Contacto</span>
        <h1>¡Hablemos!</h1>
        <p class="lead">Si tienes cualquier duda sobre nuestros servicios o quieres pedir cita, escríbenos por WhatsApp. Nuestro equipo estará encantado de ayudarte.</p>
      </div>
    </section>
    <section class="flush">
      <div class="wrap contact-grid">
        <div>
          <a class="btn" href="${whatsappUrl(site)}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
        </div>
        <ul class="facts">
          <li><strong>WhatsApp y teléfono</strong><a href="tel:+${site.whatsapp}">${esc(site.phone)}</a></li>
          <li><strong>Dirección</strong>${site.address.map(esc).join('<br>')}<br><a href="${esc(site.map)}" target="_blank" rel="noopener">Ver en el mapa</a></li>
          <li><strong>Instagram</strong><a href="${instagramUrl(site)}" target="_blank" rel="noopener">@${esc(site.instagram)}</a></li>
        </ul>
      </div>
    </section>`,
  };
}
