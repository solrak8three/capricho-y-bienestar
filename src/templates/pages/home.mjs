import { esc, whatsappUrl, treatmentCard, ctaBand } from '../components.mjs';

const POPULAR = [
  {
    slug: 'indiba',
    name: 'INDIBA',
    image: 'dsc-8458',
    text: [
      'Descubre los beneficios del tratamiento INDIBA en nuestro centro, la tecnología de radiofrecuencia más avanzada para el rejuvenecimiento, la remodelación corporal y la recuperación física.',
      'Gracias a su exclusiva tecnología Proionic®, INDIBA estimula los procesos naturales del cuerpo, mejorando la circulación, regenerando los tejidos y reduciendo la inflamación desde la primera sesión.',
    ],
  },
  {
    slug: 'luz-pulsada',
    name: 'Fotodepilación IPL',
    image: 'dsc-8574',
    text: [
      'Tratamiento estético no invasivo que utiliza una tecnología de luz para eliminar el vello no deseado. A diferencia de la depilación láser, IPL emite múltiples longitudes de onda de luz, lo que permite tratar áreas más grandes de la piel de manera más rápida.',
      'La luz es absorbida por la melanina del vello, lo que provoca un calentamiento que daña los folículos pilosos y, con el tiempo, reduce el crecimiento del vello.',
    ],
  },
  {
    slug: 'tratamientos-de-cabina',
    name: 'Limpieza facial con microabrasión',
    image: 'dsc-8464',
    text: [
      'Tratamiento estético que utiliza un dispositivo especializado para exfoliar la piel de manera superficial, eliminando las células muertas y estimulando la regeneración celular, lo que resulta en una piel más suave y luminosa.',
      'La acción del dispositivo ayuda a eliminar impurezas, puntos negros y el exceso de grasa, y contribuye a reducir la apariencia de poros dilatados y a mejorar la textura de la piel.',
    ],
  },
];

export function home({ site, treatments, reviews }) {
  return {
    path: '',
    title: '',
    section: 'inicio',
    businessSchema: true,
    body: ({ href }) => `
    <section class="hero">
      <div class="wrap">
        <div>
          <span class="eyebrow">${esc(site.tagline)}</span>
          <h1>Siéntete bien</h1>
          <p class="lead">¡Bienvenidos a Capricho, tu salón de belleza en el corazón de Extramurs, Valencia! Aquí encontrarás un refugio de bienestar y estética, donde tus deseos de belleza se hacen realidad.</p>
          <div class="actions">
            <a class="btn" href="${whatsappUrl(site)}" target="_blank" rel="noopener">Pedir cita</a>
            <a class="btn ghost" href="${href('tratamientos/')}">Ver tratamientos</a>
          </div>
        </div>
        <figure>
          <img src="${href('assets/img/fotos/terapeuta.jpg')}" width="1000" height="1216" alt="Cristina realizando un tratamiento facial en Capricho">
        </figure>
      </div>
    </section>

    <section>
      <div class="wrap">
        <span class="eyebrow">Tratamientos</span>
        <h2>Cuidamos de ti, de la cabeza a los pies</h2>
        <div class="grid">
          ${treatments.map((treatment, index) => treatmentCard({ treatment, index, href })).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="tint">
      <div class="wrap">
        <span class="eyebrow">Los más populares</span>
        <h2>Tratamientos más populares en nuestro salón</h2>
      </div>
${POPULAR.map(
  (p, i) => `      <div class="wrap popular">
        <div class="split${i % 2 ? ' reverse' : ''}">
          <div>
            <h3>${esc(p.name)}</h3>
            ${p.text.map((t) => `<p>${esc(t)}</p>`).join('\n            ')}
            <a class="more" href="${href(`tratamientos/${p.slug}/`)}">Más información</a>
          </div>
          <img src="${href(`assets/img/mini/${p.image}.jpg`)}" loading="lazy" width="720" height="576" alt="${esc(p.name)} en Capricho">
        </div>
      </div>`,
).join('\n')}
    </section>

    <section>
      <div class="wrap split">
        <div>
          <span class="eyebrow">El centro</span>
          <h2>Belleza y bienestar</h2>
          <p>En Capricho la belleza se transforma en una experiencia única y personalizada. Ubicado en el corazón de Extramurs, Valencia, nuestro centro de belleza es el destino ideal para quienes buscan relajarse, renovarse y resaltar su belleza natural.</p>
          <p>Creemos que cada persona es única y, por eso, ofrecemos una amplia gama de tratamientos diseñados para satisfacer tus necesidades específicas. Desde cuidados faciales y corporales, hasta servicios de manicura y pedicura, nuestro equipo de profesionales altamente capacitados está listo para mimarte y hacerte sentir increíble.</p>
        </div>
        <img src="${href('assets/img/mini/local.jpg')}" loading="lazy" width="720" height="679" alt="Entrada del centro de estética Capricho, en la calle Marqués de Zenete">
      </div>
    </section>

    <section class="tint">
      <div class="wrap">
        <span class="eyebrow">Opiniones</span>
        <h2>Lo que dicen de nosotros</h2>
        <div class="quotes">
          ${reviews.map((r) => `<blockquote><p>${esc(r.text)}</p><cite>${esc(r.author)}</cite></blockquote>`).join('\n          ')}
        </div>
      </div>
    </section>

${ctaBand({ site })}`,
  };
}
