// Piezas reutilizables. Cada función recibe datos y devuelve HTML (string).

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Con un tratamiento, el mensaje dice para cuál es la cita.
export const whatsappUrl = (site, treatment) => {
  const text = treatment ? `${site.whatsappText} para ${treatment.whatsappName}` : site.whatsappText;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
};

export const instagramUrl = (site) => `https://www.instagram.com/${encodeURIComponent(site.instagram)}/`;

const NAV = [
  { key: 'tratamientos', label: 'Tratamientos', path: 'tratamientos/' },
  { key: 'galeria', label: 'Galería', path: 'galeria/' },
  { key: 'contacto', label: 'Contacto', path: 'contacto/' },
];

const instagramIcon = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6" fill="currentColor"/></svg>';

export function header({ site, href, section, treatment }) {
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
    <a class="header-ig" href="${instagramUrl(site)}" target="_blank" rel="noopener" aria-label="Instagram de ${esc(site.name)}" title="Instagram">${instagramIcon}</a>
    <a class="btn header-cta" href="${whatsappUrl(site, treatment)}" target="_blank" rel="noopener">Pedir cita</a>
  </div>
</header>`;
}

const whatsappIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.2 3 6.2 6.2 6.2l1.1-1.4-2-1-.9.7a4.4 4.4 0 0 1-2-2l.7-.9-1-2z"/></svg>';
const phoneIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5h3.5l1.8 4.6-2.2 1.6a12 12 0 0 0 6.2 6.2l1.6-2.2 4.6 1.8V19a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 3 5.6a2 2 0 0 1 2-2.1z"/></svg>';
const pinIcon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const smallInstagramIcon = instagramIcon.replace('width="20" height="20"', 'width="18" height="18"');

export function footer({ site, href, treatments, treatment }) {
  const treatmentLinks = treatments
    .map((t) => `<li><a href="${href(`tratamientos/${t.slug}/`)}">${esc(t.name)}</a></li>`)
    .join('\n          ');
  return `<footer class="site-footer">
  <div class="wrap footer-main">
    <div class="footer-brand">
      <a href="${href('')}" aria-label="${esc(site.fullName)}, inicio"><img src="${href('assets/img/logo.png')}" width="120" height="73" alt="${esc(site.name)}" loading="lazy"></a>
      <p class="footer-tagline">${esc(site.tagline)}</p>
      <ul class="footer-contact">
        <li>${whatsappIcon}<a href="${whatsappUrl(site, treatment)}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></li>
        <li>${phoneIcon}<a href="tel:+${site.whatsapp}">Llamar: ${esc(site.phone)}</a></li>
        <li>${pinIcon}<span>${site.address.map(esc).join(', ')}<br><a href="${esc(site.map)}" target="_blank" rel="noopener">Cómo llegar</a></span></li>
        <li>${smallInstagramIcon}<a href="${instagramUrl(site)}" target="_blank" rel="noopener">@${esc(site.instagram)}</a></li>
      </ul>
    </div>
    <div>
      <h2>Tratamientos</h2>
      <ul class="footer-list footer-list--two">
          ${treatmentLinks}
      </ul>
    </div>
    <div>
      <h2>Información</h2>
      <ul class="footer-list">
        <li><a href="${href('galeria/')}">Galería</a></li>
        <li><a href="${href('contacto/')}">Contacto</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bar">
    <div class="wrap">
      <p>© ${site.year} ${esc(site.fullName)}</p>
      <ul class="footer-legal">
        <li><a href="${href('aviso-legal/')}">Aviso legal</a></li>
        <li><a href="${href('politica-privacidad/')}">Privacidad</a></li>
        <li><a href="${href('politica-cookies/')}">Cookies</a></li>
      </ul>
      <p>Fotografías: ${esc(site.photoCredit)}</p>
    </div>
  </div>
  <div class="footer-funding">
    <div class="wrap">
      <p>Programa Kit Digital cofinanciado por los fondos Next Generation (EU) del Mecanismo de Recuperación y Resiliencia</p>
      <img src="${href('assets/img/kit-digital.png')}" width="1000" height="61" alt="Gobierno de España, Red.es, Kit Digital, Plan de Recuperación, Transformación y Resiliencia. Financiado por la Unión Europea, NextGenerationEU" loading="lazy">
    </div>
  </div>
</footer>`;
}

// Barra fija inferior: solo se ve en móvil (style.css).
export function mobileBar({ site, treatment }) {
  return `<nav class="mobile-bar" aria-label="Contacto rápido">
    <a class="btn" href="${whatsappUrl(site, treatment)}" target="_blank" rel="noopener">${whatsappIcon}WhatsApp</a>
    <a class="btn ghost" href="tel:+${site.whatsapp}">${phoneIcon}Llamar</a>
  </nav>`;
}

export function ctaBand({ site, treatment, title = 'Pide tu cita', text = 'Escríbenos por WhatsApp y te respondemos lo antes posible.' }) {
  return `<section class="cta-band tint">
  <div class="wrap">
    <h2>${esc(title)}</h2>
    <p class="lead">${esc(text)}</p>
    <a class="btn" href="${whatsappUrl(site, treatment)}" target="_blank" rel="noopener">Escríbenos por WhatsApp</a>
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

// Foto grande: en móvil carga la versión pequeña (mini/). El corte es el mismo de style.css para móvil.
export function photo({ href, name, size, alt }) {
  return `<picture><source media="(max-width: 40rem)" srcset="${href(`assets/img/mini/${name}.jpg`)}"><img src="${href(`assets/img/fotos/${name}.jpg`)}" width="${size.width}" height="${size.height}" alt="${esc(alt)}"></picture>`;
}

export function crumbs(items) {
  const parts = items.map((i) => (i.href ? `<a href="${i.href}">${esc(i.label)}</a>` : `<span>${esc(i.label)}</span>`));
  return `<p class="crumbs">${parts.join(' / ')}</p>`;
}
