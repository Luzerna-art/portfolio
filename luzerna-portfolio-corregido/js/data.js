/* Contenido central del portfolio: edita aquí proyectos, enlaces e imágenes. */
const site = {
  name: 'Luzerna',
  owner: 'Lucía Parra González',
  email: 'luciaparracontacto@gmail.com',
  instagram: '[URL de Instagram]',
  linktree: '[URL de Linktree]',
  behance: '[URL de Behance]',
  description: '[Texto breve de presentación de Lucía Parra González, ilustradora y diseñadora.]',
  skills: ['Ilustración', 'Diseño', 'Packaging', 'Diseño web', 'Cartelería', 'Diseño de personajes', 'Cómic']
};

const categories = [
  { slug: 'ilustracion', nombre: 'Ilustración', hover: ['assets/img/home/ilustracion-1.webp','assets/img/home/ilustracion-2.webp','assets/img/home/ilustracion-3.webp'], proyectos: [
    { slug: 'pecados-capitales', layout: 'full' }, { slug: 'agenda-tke-2027', layout: 'half' }, { slug: 'reinas', layout: 'narrow' }, { slug: 'la-garza-y-la-grulla', layout: 'wide' }
  ]},
  { slug: 'diseno', nombre: 'Diseño', hover: ['assets/img/home/diseno-1.webp','assets/img/home/diseno-2.webp','assets/img/home/diseno-3.webp'], proyectos: [
    { slug: 'noodo', layout: 'full' }, { slug: 'corma', layout: 'half' }, { slug: 'ohno', layout: 'narrow' }, { slug: 'el-salon', layout: 'wide' }, { slug: 'libro-arte', layout: 'full' }
  ]},
  { slug: 'comic-personajes', nombre: 'Cómic y personajes', hover: ['assets/img/home/comic-personajes-1.webp','assets/img/home/comic-personajes-2.webp','assets/img/home/comic-personajes-3.webp'], proyectos: [
    { slug: 'peak', layout: 'full' }, { slug: 'pecados-capitales', layout: 'narrow', also: true }, { slug: 'reinas', layout: 'wide', also: true }
  ]}
];

const projects = {
  'pecados-capitales': { titulo: 'Pecados Capitales', subtitulo: 'Baraja de carta + libro', categoriaPrincipal: 'ilustracion', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/pecados-capitales/hero.webp', alt: 'Imagen principal del proyecto Pecados Capitales', galeria: ['assets/img/pecados-capitales/proceso-1.webp','assets/img/pecados-capitales/proceso-2.webp','assets/img/pecados-capitales/proceso-3.webp','assets/img/pecados-capitales/proceso-4.webp','assets/img/pecados-capitales/proceso-5.webp'] },
  'agenda-tke-2027': { titulo: 'Agenda TKE 2027', subtitulo: 'Ilustraciones', categoriaPrincipal: 'ilustracion', año: '2026', contexto: 'Encargo real para TKE, ya producido', herramientas: '[Herramientas]', rol: 'Ilustraciones realizadas junto a dos compañeras', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/agenda-tke-2027/hero.webp', alt: 'Imagen principal de las ilustraciones para la Agenda TKE 2027', galeria: ['assets/img/agenda-tke-2027/proceso-1.webp','assets/img/agenda-tke-2027/proceso-2.webp','assets/img/agenda-tke-2027/proceso-3.webp','assets/img/agenda-tke-2027/proceso-4.webp','assets/img/agenda-tke-2027/proceso-5.webp'] },
  'reinas': { titulo: 'Reinas', subtitulo: 'Cartas', categoriaPrincipal: 'ilustracion', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/reinas/hero.webp', alt: 'Imagen principal del proyecto Reinas', galeria: ['assets/img/reinas/proceso-1.webp','assets/img/reinas/proceso-2.webp','assets/img/reinas/proceso-3.webp','assets/img/reinas/proceso-4.webp','assets/img/reinas/proceso-5.webp'] },
  'la-garza-y-la-grulla': { titulo: 'La Garza y La Grulla', subtitulo: 'Fanzine ilustrado', categoriaPrincipal: 'ilustracion', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/la-garza-y-la-grulla/hero.webp', alt: 'Imagen principal del fanzine La Garza y La Grulla', galeria: ['assets/img/la-garza-y-la-grulla/proceso-1.webp','assets/img/la-garza-y-la-grulla/proceso-2.webp','assets/img/la-garza-y-la-grulla/proceso-3.webp','assets/img/la-garza-y-la-grulla/proceso-4.webp','assets/img/la-garza-y-la-grulla/proceso-5.webp'] },
  'noodo': { titulo: 'Noodo', subtitulo: 'Packaging · Festival de videojuegos indies', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/noodo/hero.webp', alt: 'Imagen principal del proyecto Noodo', galeria: ['assets/img/noodo/proceso-1.webp','assets/img/noodo/proceso-2.webp','assets/img/noodo/proceso-3.webp','assets/img/noodo/proceso-4.webp','assets/img/noodo/proceso-5.webp'] },
  'corma': { titulo: 'Corma', subtitulo: 'Identidad · Canal digital de ilustración', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/corma/hero.webp', alt: 'Imagen principal del proyecto Corma', video: '[Ruta del vídeo, si procede]', galeria: ['assets/img/corma/proceso-1.webp','assets/img/corma/proceso-2.webp','assets/img/corma/proceso-3.webp','assets/img/corma/proceso-4.webp','assets/img/corma/proceso-5.webp'] },
  'ohno': { titulo: 'OHNO', subtitulo: 'Editorial · Periódico basado en las tipografías de la fundación OHNO', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/ohno/hero.webp', alt: 'Imagen principal del periódico OHNO', galeria: ['assets/img/ohno/proceso-1.webp','assets/img/ohno/proceso-2.webp','assets/img/ohno/proceso-3.webp','assets/img/ohno/proceso-4.webp','assets/img/ohno/proceso-5.webp'] },
  'el-salon': { titulo: 'El Salón', subtitulo: 'Cartelería · Festival de cine independiente en Madrid', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/el-salon/hero.webp', alt: 'Imagen principal del festival El Salón', galeria: ['assets/img/el-salon/proceso-1.webp','assets/img/el-salon/proceso-2.webp','assets/img/el-salon/proceso-3.webp','assets/img/el-salon/proceso-4.webp','assets/img/el-salon/proceso-5.webp'] },
  'libro-arte': { titulo: '[Título del libro]', subtitulo: 'Maquetación y fotografía', categoriaPrincipal: 'diseno', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/libro-arte/hero.webp', alt: 'Imagen principal del proyecto de libro de arte', galeria: ['assets/img/libro-arte/proceso-1.webp','assets/img/libro-arte/proceso-2.webp','assets/img/libro-arte/proceso-3.webp','assets/img/libro-arte/proceso-4.webp','assets/img/libro-arte/proceso-5.webp'] },
  'peak': { titulo: 'PEAK', subtitulo: 'Propuesta de cómic', categoriaPrincipal: 'comic-personajes', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/peak/hero.webp', alt: 'Imagen principal de la propuesta de cómic PEAK', galeria: ['assets/img/peak/proceso-1.webp','assets/img/peak/proceso-2.webp','assets/img/peak/proceso-3.webp','assets/img/peak/proceso-4.webp','assets/img/peak/proceso-5.webp'] }
};

const tools = {
  'Procreate': ['assets/img/tools/procreate-1.webp','assets/img/tools/procreate-2.webp','assets/img/tools/procreate-3.webp'],
  'Illustrator': ['assets/img/tools/illustrator-1.webp','assets/img/tools/illustrator-2.webp','assets/img/tools/illustrator-3.webp'],
  'InDesign': ['assets/img/tools/indesign-1.webp','assets/img/tools/indesign-2.webp','assets/img/tools/indesign-3.webp'],
  'Figma': ['assets/img/tools/figma-1.webp','assets/img/tools/figma-2.webp','assets/img/tools/figma-3.webp'],
  'Affinity': ['assets/img/tools/affinity-1.webp','assets/img/tools/affinity-2.webp','assets/img/tools/affinity-3.webp'],
  'After Effects': ['assets/img/tools/after-effects-1.webp','assets/img/tools/after-effects-2.webp','assets/img/tools/after-effects-3.webp']
};
