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
  serve.mjs           Servidor local para ver docs/
docs/                 Salida generada: es lo que publica GitHub Pages
```

El flujo es siempre el mismo: **contenido (`src/content`) + plantillas (`src/templates`) → `docs/`**.

## Uso

```bash
npm run build      # genera docs/
npm run dev        # genera docs/ y lo sirve en http://localhost:8766/
```

`docs/` se versiona: GitHub Pages publica esa carpeta de la rama `main`. Después de cambiar algo en
`src/`, hay que ejecutar `npm run build` y commitear también `docs/`.

## Tareas habituales

- **Cambiar un texto de un tratamiento:** `src/content/treatments.json`.
- **Cambiar teléfono, dirección o Instagram:** `src/content/site.json`.
- **Añadir un tratamiento:** nueva entrada en `treatments.json`; si lleva foto, ponerla en
  `src/assets/img/fotos/` y `mini/`, y poner su nombre (sin `.jpg`) en `image`.
- **Título y descripción en Google de un tratamiento:** `seoTitle` y `seoDescription` en `treatments.json`.
- **Añadir fotos a la galería:** copiarlas a `src/assets/img/fotos/` y `mini/`; la galería lee la carpeta.
- **Colores y tipografías:** variables al principio de `src/assets/css/style.css`.

## Dominio

La URL de producción es `https://caprichobienestar.es` (`site.json`, campo `url`). Para publicar en
GitHub Pages con ese dominio hay que añadir un fichero `docs/CNAME` y apuntar el DNS (desde DonDominio).
El repo `caprichoybienestar_web` conserva, como copia de seguridad, la web original en WordPress.

## Notas sobre el contenido

- Los textos y las imágenes son los de la web anterior. Se han corregido erratas evidentes.
- Los textos legales se han adaptado a una web sin formulario ni cookies: conviene que los revise
  la titular o su gestor.
