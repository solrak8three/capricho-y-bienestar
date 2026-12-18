// Piezas reutilizables. Cada función recibe datos y devuelve HTML (string).

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const whatsappUrl = (site) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappText)}`;

const NAV = [
  { key: 'tratamientos', label: 'Tratamientos', path: 'tratamientos/' },
  { key: 'galeria', label: 'Galería', path: 'galeria/' },
  { key: 'contacto', label: 'Contacto', path: 'contacto/' },
];

export function header({ site, href, section }) {
  const links = NAV.map(
    (n) => `<a href="${href(n.path)}"${n.key === section ? ' aria-current="page"' : ''}>${n.label}</a>`,
  ).join('\n        ');
  return `<header class="site-header">
  <div class="wrap">
    <a class="brand" href="${href('')}" aria-label="${esc(site.fullName)}, inicio">
      <img src="${href('assets/img/logo.png')}" width="120" height="73" alt="${esc(site.name)}">
    </a>
    <nav class="nav" aria-label="Principal">
        ${links}
    </nav>
    <a class="btn header-cta" href="${whatsappUrl(site)}" target="_blank" rel="noopener">Pedir cita</a>
  </div>
</header>`;
}

export function footer({ site, href, treatments }) {
  const treatmentLinks = treatments
    .map((t) => `<li><a href="${href(`tratamientos/${t.slug}/`)}">${esc(t.name)}</a></li>`)
    .join('\n          ');
  return `<footer class="site-footer">
  <div class="wrap">
    <div>
      <h2>${esc(site.fullName)}</h2>
      <p>${site.address.map(esc).join('<br>')}</p>
      <p><a href="${whatsappUrl(site)}" target="_blank" rel="noopener">WhatsApp ${esc(site.phone)}</a><br>
      <a href="${esc(site.instagram)}" target="_blank" rel="noopener">Instagram</a></p>
    </div>
    <div>
      <h2>Tratamientos</h2>
      <ul>
          ${treatmentLinks}
      </ul>
    </div>
    <div>
      <h2>Información</h2>
      <ul>
        <li><a href="${href('galeria/')}">Galería</a></li>
        <li><a href="${href('contacto/')}">Contacto</a></li>
        <li><a href="${href('aviso-legal/')}">Aviso legal</a></li>
        <li><a href="${href('politica-privacidad/')}">Política de privacidad</a></li>
        <li><a href="${href('politica-cookies/')}">Política de cookies</a></li>
      </ul>
    </div>
    <p class="legalline">© ${site.year} ${esc(site.name)} · Foto: ${esc(site.photoCredit)}</p>
  </div>
</footer>`;
}

export function ctaBand({ site, title = 'Pide tu cita', text = 'Escríbenos por WhatsApp y te respondemos lo antes posible.' }) {
  return `<section class="cta-band tint">
  <div class="wrap">
    <h2>${esc(title)}</h2>
    <p class="lead">${esc(text)}</p>
    <a class="btn" href="${whatsappUrl(site)}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
  </div>
</section>`;
}

export function treatmentCard({ treatment, index, href }) {
  return `<a class="card" href="${href(`tratamientos/${treatment.slug}/`)}">
      <span class="num">${String(index + 1).padStart(2, '0')}</span>
      <h3>${esc(treatment.name)}</h3>
      <p>${esc(treatment.short)}</p>
    </a>`;
}

export function crumbs(items) {
  const parts = items.map((i) => (i.href ? `<a href="${i.href}">${esc(i.label)}</a>` : `<span>${esc(i.label)}</span>`));
  return `<p class="crumbs">${parts.join(' / ')}</p>`;
}
