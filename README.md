# Capricho y Bienestar — web

Web de Capricho Estética, Masajes y Bienestar (Extramurs, Valencia). Sitio estático generado con un
script de Node sin dependencias: no hay `npm install`, ni framework, ni fuentes ni scripts externos.

## Estructura

```
src/
  content/            Contenido, separado del diseño
    site.json           Datos del negocio (dirección, teléfono, WhatsApp, Instagram, URL)
    treatments.json     Los tratamientos: añadir uno aquí crea su página y su tarjeta
    reviews.json        Opiniones de la portada
    redirects.json      Direcciones de la web antigua y a qué página llevan
    legal/*.html        Textos legales
  templates/          Cómo se pinta el contenido (funciones que devuelven HTML)
    layout.mjs          <head>, cabecera, pie: envoltorio común
    components.mjs      Piezas reutilizables: cabecera, pie, tarjeta, banda de contacto
    pages/*.mjs         Una plantilla por tipo de página
  assets/
    css/style.css       Hoja de estilos única
    img/                Logo, favicon y fotos (fotos/ a 1600 px, mini/ a 720 px)
scripts/
  build.mjs           Genera docs/ a partir de src/
  check.mjs           Comprueba docs/ (enlaces, títulos, sitemap) antes de publicar
  serve.mjs           Servidor local para ver docs/
docs/                 Salida generada, fuera de git
.github/workflows/    Comprobación y publicación automáticas
```

El flujo es siempre el mismo: **contenido (`src/content`) + plantillas (`src/templates`) → `docs/`**.

## Uso

```bash
npm run build      # genera docs/
npm run check      # comprueba docs/
npm run dev        # genera docs/ y lo sirve en http://localhost:8766/
```

## Publicar

Cada push a GitHub genera la web y la comprueba. Si la rama es `main` y todo va bien, además la publica en
`https://caprichobienestar.es`. Si algo falla, la web publicada se queda como estaba. `docs/` no se commitea.

1. Crear una rama, cambiar `src/` y verlo con `npm run dev`.
2. Subir la rama: GitHub la comprueba, sin publicar.
3. Mergear a `main`: se publica sola.

Para volver atrás, `git revert` del commit y push a `main`.

## Tareas habituales

- **Cambiar un texto de un tratamiento:** `src/content/treatments.json`.
- **Cambiar teléfono, dirección o Instagram:** `src/content/site.json`.
- **Añadir un tratamiento:** nueva entrada en `treatments.json`; si lleva foto, ponerla en
  `src/assets/img/fotos/` y `mini/`, y poner su nombre (sin `.jpg`) en `image`.
- **Título y descripción en Google de un tratamiento:** `seoTitle` y `seoDescription` en `treatments.json`.
- **Añadir fotos a la galería:** copiarlas a `src/assets/img/fotos/` y `mini/`; la galería lee la carpeta.
- **Colores y tipografías:** variables al principio de `src/assets/css/style.css`.

## Dominio

La URL de producción es `https://caprichobienestar.es` (`site.json`, campo `url`). El dominio se
configura en GitHub (Settings → Pages) y el DNS, en DonDominio.
El repo `caprichoybienestar_web` conserva, como copia de seguridad, la web original en WordPress.

## Notas sobre el contenido

- Los textos y las imágenes son los de la web anterior. Se han corregido erratas evidentes.
- Los textos legales se han adaptado a una web sin formulario ni cookies: conviene que los revise
  la titular o su gestor.
