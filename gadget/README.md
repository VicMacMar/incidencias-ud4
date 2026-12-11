# Gadget de accesibilidad

Botón flotante que abre un panel con opciones para adaptar una web a cada usuario: tamaño del texto, tipografía, color y otras ayudas. Las preferencias se guardan en el navegador con `localStorage`.

Práctica UD5 · Desarrollo de Interfaces Web · 2.º DAW

## Archivos

- `gadget.js`: crea el botón y el panel y aplica los ajustes.
- `gadget.css`: estilos del gadget y de cada ajuste.
- `fuentes/`: archivos de la fuente OpenDyslexic en formato `.woff2`.

## Cómo integrarlo en una web

1. Copia la carpeta del gadget dentro de tu proyecto, por ejemplo con el nombre `gadget/`:

   ```
   gadget/
   ├── gadget.js
   ├── gadget.css
   └── fuentes/
       ├── OpenDyslexic-Regular.woff2
       └── OpenDyslexic-Bold.woff2
   ```

2. Añade estas dos líneas dentro del `<head>` de tu `index.html`:

   ```html
   <link rel="stylesheet" href="gadget/gadget.css">
   <script src="gadget/gadget.js" defer></script>
   ```

No hace falta escribir nada más en el HTML: el script crea el botón y el panel él solo.

## Fuentes

- **Atkinson Hyperlegible** se carga desde Google Fonts con un `@import` al principio de `gadget.css`.
- **OpenDyslexic** no está en Google Fonts. Hay que descargar los archivos `.woff2` (Regular y Bold) desde su web oficial y guardarlos en la carpeta `fuentes/` con los nombres `OpenDyslexic-Regular.woff2` y `OpenDyslexic-Bold.woff2`.

## Opciones del panel

| Grupo | Opciones |
|---|---|
| Tamaño del texto | Normal, A+ (112,5 %), A++ (125 %) y A+++ (150 %) |
| Tipografía | Predeterminada, Atkinson Hyperlegible y OpenDyslexic |
| Color y contraste | Normal, alto contraste y escala de grises |
| Otras ayudas | Resaltar enlaces e interlineado amplio |
| General | Restablecer todo y guardar las preferencias al recargar |

## Requisitos de la web donde se integra

- Los tamaños de texto deben estar en `rem`, porque el cambio de tamaño se hace sobre el `font-size` de `<html>`.
- El contenido de la página debe estar dentro de `<header>`, `<main>` o `<footer>`. Los ajustes de fuente y color se aplican a esos elementos, nunca a `<body>`, para que el botón flotante siga fijo en pantalla.

## Accesibilidad del gadget

- El botón flotante es un `<button>` con `aria-label`, `aria-expanded` y `aria-controls`.
- El panel tiene `role="dialog"` y `aria-labelledby` apuntando a su título.
- Al abrir el panel, el foco pasa a él. Con la tecla Esc se cierra y el foco vuelve al botón.
- Todo se puede usar con teclado y el foco siempre se ve.
- Cada grupo de opciones usa `fieldset` y `legend`, y se ve cuál está activa.
- Las zonas de pulsación miden al menos 44 × 44 px.
- El gadget no tiene animaciones, así que no hay nada que adaptar a `prefers-reduced-motion`.
- Los ajustes se guardan en `localStorage` dentro de un `try/catch`, por si el navegador lo bloquea (por ejemplo, en modo privado).

## Uso con teclado

- **Tab** llega al botón flotante; **Intro** o **Espacio** abren el panel.
- Dentro del panel, **Tab** recorre los controles, las **flechas** cambian la opción de un grupo y **Espacio** marca o desmarca las casillas.
- **Esc** cierra el panel.
