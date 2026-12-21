# Luzerna — portfolio web

Web estática desarrollada con HTML, CSS y JavaScript vanilla. No necesita npm, compilación ni servidor: abre `index.html` para probarla o publícala directamente en GitHub Pages.

## Estructura

- `index.html`: Home y estados hover/foco.
- `categoria.html?c=ilustracion|diseno|comic-personajes`: categorías generadas desde `js/data.js`.
- `proyecto.html?p=<slug>`: ficha de proyecto generada desde `js/data.js`.
- `contacto.html`: About, herramientas y contacto.
- `css/style.css`: sistema visual y responsive.
- `js/data.js`: datos, categorías, proyectos, enlaces y herramientas.
- `js/main.js`: navegación, footer, placeholders y entrada.
- `js/home.js`, `js/categoria.js`, `js/proyecto.js`, `js/contacto.js`: lógica de cada página.

## Añadir o editar un proyecto

1. Abre `js/data.js` y añade un objeto dentro de `projects`, usando un slug sin espacios ni tildes.
2. Completa título, subtítulo, categoría principal, año, contexto, herramientas, concepto, texto alternativo y galería. Si un dato no está disponible, conserva o sustituye el placeholder entre corchetes.
3. Añade el slug y su `layout` (`full`, `half`, `narrow` o `wide`) al array `proyectos` de la categoría correspondiente.
4. Para que aparezca en la Home al pasar el cursor, añade de 3 a 4 imágenes a `hover` en la categoría.

## Nombrar imágenes

- Imagen principal: `assets/img/<slug>/hero.webp`.
- Proceso: `assets/img/<slug>/proceso-1.webp`, `proceso-2.webp`, etc.
- Home: `assets/img/home/<categoria>-1.webp`, etc. Categorías: `ilustracion`, `diseno`, `comic-personajes`.
- About: `assets/img/contacto/retrato.webp`.
- Herramientas: `assets/img/tools/<herramienta>-1.webp`, `-2.webp`, `-3.webp`. Usa `after-effects` para After Effects.
- Ojo: `assets/ojo.gif` (animado) y `assets/ojo.svg` (reducir movimiento).

Si falta una imagen, se muestra un placeholder gris oscuro con la ruta esperada.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta al repositorio, en la rama `main` y en la raíz.
2. En GitHub entra en **Settings > Pages**.
3. En **Build and deployment**, elige **Deploy from a branch**.
4. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
5. Espera a que GitHub Pages publique la web. El archivo `.nojekyll` ya está incluido.

## Suposiciones

- Las tres categorías y el orden de proyectos se han tomado de la especificación facilitada.
- Las imágenes que aún no existen se representan mediante cajas placeholder; no se han inventado fotografías ni ilustraciones.
- Los textos de concepto, herramientas y varios metadatos quedan entre corchetes para que puedas sustituirlos.
- Los enlaces de Instagram, Linktree y Behance quedan como placeholders hasta disponer de las URLs definitivas.
- Se ha usado el logo vectorial dibujado mediante SVG inline (ojo con rayos) y tipografía Gloock para el wordmark, siguiendo el aspecto del wireframe.
- El vídeo de Corma solo se mostrará cuando sustituyas su placeholder por una ruta real.
