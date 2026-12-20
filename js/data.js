/* Contenido central del portfolio: edita aquí proyectos, enlaces e imágenes. */
const site = {
  name: 'Luzerna',
  owner: 'Lucía Parra González',
  email: 'luciaparracontacto@gmail.com',
  instagram: 'https://www.instagram.com/luzerna_art?avpt=MW8xZDdkaTF4bGdybg==',
  linktree: 'https://linktr.ee/luzernaart?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAcGRvZgJzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaeqnt-BAC5f8B-r3aElDtPsNQk8OV3N2a5NcqmjCZtXs3ae0aOV7FdWFCUZmQ_aem_Bbisg7B57PRpQF_IprFwMg',
  description: 'Soy Lucía Parra González, ilustradora, diseñadora y artista. Exploro distintas formas de contar ideas a través de la imagen, combinando ilustración, diseño gráfico y proyectos visuales.',
  skills: ['Ilustración', 'Diseño', 'Packaging', 'Diseño web', 'Cartelería', 'Diseño de personajes', 'Cómic']
};

const categories = [
  { slug: 'ilustracion', nombre: 'Ilustración', hover: ['assets/img/home/ilustracion-1.webp'], proyectos: [
    { slug: 'pecados-capitales', layout: 'full' }, { slug: 'agenda-tke-2027', layout: 'half' }, { slug: 'reinas', layout: 'narrow' }
  ]},
  { slug: 'diseno', nombre: 'Diseño', hover: ['assets/img/home/diseno-1.webp'], proyectos: [
    { slug: 'noodo', layout: 'full' }, { slug: 'corma', layout: 'half' }, { slug: 'ohno', layout: 'narrow' }, { slug: 'el-salon', layout: 'wide' }
  ]},
  { slug: 'comic-personajes', nombre: 'Cómic y personajes', hover: ['assets/img/home/comic-personajes-1.webp'], proyectos: [
    { slug: 'peak', layout: 'full' }, { slug: 'pecados-capitales', layout: 'narrow', also: true }, { slug: 'reinas', layout: 'wide', also: true }
  ]}
];

const projects = {
  'pecados-capitales': { portada: 'assets/img/pecados-capitales/hero.webp', titulo: 'Pecados Capitales', subtitulo: 'Baraja ilustrada y pequeño libro', categoriaPrincipal: 'ilustracion', año: '2026', herramientas: 'Procreate, Illustrator e InDesign', concepto: 'Pecados Capitales reinterpreta los siete pecados a través de una colección de cartas ilustradas. Cada pecado se representa mediante la combinación simbólica de un animal y una flor, creando un universo visual propio. La baraja se acompaña de un pequeño libro que amplía el significado de cada pecado y explica las relaciones entre sus símbolos.', hero: 'assets/img/pecados-capitales/hero.webp', alt: 'Mockup de la baraja ilustrada Pecados Capitales y su pequeño libro', galeriaFormato: 'natural', galeria: ['assets/img/pecados-capitales/proceso-1.webp','assets/img/pecados-capitales/proceso-2.webp','assets/img/pecados-capitales/proceso-5.webp','assets/img/pecados-capitales/proceso-6.webp'], galeriaRatios: ['1359 / 1867','1447 / 2048','16 / 9','16 / 9'] },
  'agenda-tke-2027': { portada: 'assets/agenda-tke-2027/hero.webp', titulo: 'Agenda TKE 2027', subtitulo: 'Ilustración · Calendario corporativo', categoriaPrincipal: 'ilustracion', año: '2026', herramientas: 'Illustrator', concepto: 'El proyecto representa la movilidad de una forma visual y llamativa, convirtiendo los números en elementos arquitectónicos y recorridos que evocan ascensores, escaleras y desplazamientos. A través de composiciones dinámicas, volúmenes y figuras en movimiento, la ilustración construye una pequeña ciudad en constante transformación. La paleta cromática de TKE guía todo el sistema visual: sus colores corporativos se combinan en contrastes vivos y degradados que aportan energía, profundidad y continuidad a cada escena.', hero: 'assets/agenda-tke-2027/hero.webp', alt: 'Agenda TKE 2027', galeriaFormato: 'natural', galeria: ['assets/agenda-tke-2027/proceso-6.webp','assets/agenda-tke-2027/proceso-2.webp','assets/agenda-tke-2027/proceso-4.webp','assets/agenda-tke-2027/proceso-5.webp','assets/agenda-tke-2027/proceso-3.webp'], galeriaRatios: ['1471 / 2048','4 / 3','4 / 3','2048 / 1467','1257 / 1600'] },
  'reinas': { portada: 'assets/img/reinas/portada.webp', titulo: 'Reinas', subtitulo: 'Cartas', categoriaPrincipal: 'ilustracion', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/reinas/portada.webp', alt: 'Imagen principal del proyecto Reinas', galeria: ['assets/img/reinas/proceso-1.webp','assets/img/reinas/proceso-2.webp','assets/img/reinas/proceso-3.webp','assets/img/reinas/proceso-4.webp','assets/img/reinas/proceso-5.webp'] },
  'noodo': { titulo: 'Noodo', subtitulo: 'Packaging · Festival de videojuegos indies', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/noodo/hero.webp', alt: 'Imagen principal del proyecto Noodo', galeria: ['assets/img/noodo/proceso-1.webp','assets/img/noodo/proceso-2.webp','assets/img/noodo/proceso-3.webp','assets/img/noodo/proceso-4.webp','assets/img/noodo/proceso-5.webp'] },
  'corma': { titulo: 'Croma', subtitulo: 'Identidad · Canal digital de ilustración', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/corma/hero.webp', alt: 'Imagen principal del proyecto Croma', video: '[Ruta del vídeo, si procede]', galeria: ['assets/img/corma/proceso-1.webp','assets/img/corma/proceso-2.webp','assets/img/corma/proceso-3.webp','assets/img/corma/proceso-4.webp','assets/img/corma/proceso-5.webp'] },
  'ohno': { titulo: 'OHNO', subtitulo: 'Editorial · Periódico basado en las tipografías de la fundación OHNO', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/ohno/hero.webp', alt: 'Imagen principal del periódico OHNO', galeria: ['assets/img/ohno/proceso-1.webp','assets/img/ohno/proceso-2.webp','assets/img/ohno/proceso-3.webp','assets/img/ohno/proceso-4.webp','assets/img/ohno/proceso-5.webp'] },
  'el-salon': { titulo: 'El Salón', subtitulo: 'Cartelería · Festival de cine independiente en Madrid', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/el-salon/hero.webp', alt: 'Imagen principal del festival El Salón', galeria: ['assets/img/el-salon/proceso-1.webp','assets/img/el-salon/proceso-2.webp','assets/img/el-salon/proceso-3.webp','assets/img/el-salon/proceso-4.webp','assets/img/el-salon/proceso-5.webp'] },
  'peak': { titulo: 'PEAK', subtitulo: 'Cómic de fantasía · Proyecto personal', categoriaPrincipal: 'comic-personajes', año: '2026', herramientas: 'Procreate', concepto: 'PEAK es un proyecto personal de cómic de fantasía que explora la caída de quienes se dejan dominar por los pecados capitales. A través de una historia de criaturas, enfrentamientos y personajes fantásticos, la narración plantea cómo la paciencia se convierte en la única virtud capaz de resistir el paso del tiempo y la destrucción. El proyecto abarca el desarrollo visual de los personajes, la narrativa y la composición de las páginas, desde los primeros bocetos hasta la ilustración final.', hero: 'assets/img/peak/hero.webp', alt: 'Portada del cómic PEAK, con una criatura fantástica ilustrada', galeriaFormato: 'vertical', galeria: ['assets/img/peak/proceso-1.webp','assets/img/peak/proceso-2.webp','assets/img/peak/proceso-3.webp','assets/img/peak/proceso-4.webp','assets/img/peak/proceso-5.webp','assets/img/peak/proceso-6.webp'] }
};

const tools = {
  'Procreate': ['assets/img/tools/procreate-1.webp','assets/img/tools/procreate-2.webp','assets/img/tools/procreate-3.webp'],
  'Illustrator': ['assets/img/tools/illustrator-1.webp','assets/img/tools/illustrator-2.webp','assets/img/tools/illustrator-3.webp'],
  'InDesign': ['assets/img/tools/indesign-1.webp','assets/img/tools/indesign-2.webp','assets/img/tools/indesign-3.webp'],
  'Figma': ['assets/img/tools/figma-1.webp','assets/img/tools/figma-2.webp','assets/img/tools/figma-3.webp'],
  'Affinity': ['assets/img/tools/affinity-1.webp','assets/img/tools/affinity-2.webp','assets/img/tools/affinity-3.webp'],
  'After Effects': ['assets/img/tools/after-effects-1.webp','assets/img/tools/after-effects-2.webp','assets/img/tools/after-effects-3.webp']
};
