/* Contenido central del portfolio: edita aquí proyectos, enlaces e imágenes. */
const site = {
  name: 'Luzerna',
  owner: 'Lucía Parra González',
  email: 'luciaparracontacto@gmail.com',
  instagram: '[URL de Instagram]',
  linktree: '[URL de Linktree]',
  behance: '[URL de Behance]',
  description: 'Ilustración, diseño y personajes con luz propia. Elige una categoría y empieza a descubrir.',
  skills: ['Ilustración', 'Diseño', 'Packaging', 'Diseño web', 'Cartelería', 'Diseño de personajes', 'Cómic']
};

const categories = [
  { slug: 'ilustracion', nombre: 'Ilustración', hover: ['assets/img/home/ilustracion-1.webp'], proyectos: [
    { slug: 'pecados-capitales', layout: 'full' }, { slug: 'agenda-tke-2027', layout: 'half' }, { slug: 'reinas', layout: 'narrow' }
  ]},
  { slug: 'diseno', nombre: 'Diseño', hover: ['assets/img/home/diseno-1.webp'], proyectos: [
    { slug: 'noodo', layout: 'full' }, { slug: 'corma', layout: 'half' }, { slug: 'ohno', layout: 'narrow' }, { slug: 'el-salon', layout: 'wide' }, { slug: 'libro-arte', layout: 'full' }
  ]},
  { slug: 'comic-personajes', nombre: 'Cómic y personajes', hover: ['assets/img/home/comic-personajes-1.webp'], proyectos: [
    { slug: 'peak', layout: 'full' }, { slug: 'pecados-capitales', layout: 'narrow', also: true }, { slug: 'reinas', layout: 'wide', also: true }
  ]}
];

const projects = {
  'pecados-capitales': { portada: 'assets/img/pecados-capitales/portada.webp', titulo: 'Pecados Capitales', subtitulo: 'Baraja de carta + libro', categoriaPrincipal: 'ilustracion', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/pecados-capitales/hero.webp', alt: 'Imagen principal del proyecto Pecados Capitales', galeria: ['assets/img/pecados-capitales/proceso-1.webp','assets/img/pecados-capitales/proceso-2.webp','assets/img/pecados-capitales/proceso-3.webp','assets/img/pecados-capitales/proceso-4.webp','assets/img/pecados-capitales/proceso-5.webp'] },
  'agenda-tke-2027': { portada: 'assets/img/agenda-tke-2027/portada.webp', titulo: 'Agenda TKE 2027', subtitulo: 'Ilustraciones', categoriaPrincipal: 'ilustracion', año: '2026', contexto: 'Encargo real para TKE, ya producido', herramientas: '[Herramientas]', rol: 'Ilustraciones realizadas junto a dos compañeras', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/agenda-tke-2027/portada.webp', alt: 'Imagen principal de las ilustraciones para la Agenda TKE 2027', galeria: ['assets/img/agenda-tke-2027/proceso-1.webp','assets/img/agenda-tke-2027/proceso-2.webp','assets/img/agenda-tke-2027/proceso-3.webp','assets/img/agenda-tke-2027/proceso-4.webp','assets/img/agenda-tke-2027/proceso-5.webp'] },
  'reinas': { portada: 'assets/img/reinas/portada.webp', titulo: 'Reinas', subtitulo: 'Cartas', categoriaPrincipal: 'ilustracion', año: '[Año]', contexto: '[Asignatura / curso]', herramientas: '[Herramientas]', concepto: '[Texto del concepto del proyecto.]', hero: 'assets/img/reinas/portada.webp', alt: 'Imagen principal del proyecto Reinas', galeria: ['assets/img/reinas/proceso-1.webp','assets/img/reinas/proceso-2.webp','assets/img/reinas/proceso-3.webp'] },
  'noodo': { titulo: 'Noodo', subtitulo: 'Festival de videojuegos indies', categoriaPrincipal: 'diseno', año: '2026', herramientas: 'InDesign, Photoshop, Illustrator y Procreate', concepto: 'NOODO es un festival ficticio de videojuegos independientes que conecta el encuentro presencial con una experiencia digital. La identidad se despliega en ambos entornos: desde el espacio del evento y sus soportes físicos hasta la web y sus aplicaciones interactivas.', hero: 'assets/img/noodo/hero.webp', heroFit: 'contain', alt: 'Stand de información del festival NOODO', galeriaFormato: 'natural', galeria: ['assets/img/noodo/proceso-1.webp','assets/img/noodo/proceso-2.webp','assets/img/noodo/proceso-3.webp','assets/img/noodo/proceso-4.webp','assets/img/noodo/proceso-5.webp'] },
  'corma': { titulo: 'Croma', subtitulo: 'Identidad · Canal digital de ilustración', categoriaPrincipal: 'diseno', año: '2026', herramientas: 'After Effects e Illustrator', concepto: 'Croma es un canal ficticio online dedicado a la ilustración, concebido como un espacio digital para descubrir, compartir y acercarse a distintas propuestas y procesos creativos.', hero: 'assets/img/corma/hero.webp', alt: 'Imagen principal del proyecto Croma', galeriaFormato: 'croma', galeria: ['assets/img/corma/proceso-1.webp','assets/img/corma/proceso-2.webp','assets/img/corma/proceso-3.mp4'] },
  'ohno': { titulo: 'OHNO', subtitulo: 'Periódico tipográfico', categoriaPrincipal: 'diseno', año: '2025', herramientas: 'InDesign', concepto: 'OHNO es un periódico ficticio diseñado íntegramente con tipografías de la fundición Ohno Type. El proyecto explora la personalidad y la versatilidad de sus familias tipográficas, utilizándolas como recurso principal para construir la jerarquía, el ritmo y el lenguaje visual de la publicación.', hero: 'assets/img/ohno/hero.webp', alt: 'Imagen principal del periódico OHNO', galeriaFormato: 'ohno', galeria: ['assets/img/ohno/proceso-1.webp','assets/img/ohno/proceso-2.webp','assets/img/ohno/proceso-3.webp'] },
  'el-salon': { titulo: 'El Salón', subtitulo: 'Festival de cine independiente en Madrid', categoriaPrincipal: 'diseno', año: '2026', contexto: '', herramientas: 'After Effects e Illustrator', concepto: 'EL SALÓN es un festival ficticio de cine en Madrid cuya identidad visual juega con los calados y las contraformas de las letras. La tipografía se convierte en el recurso gráfico principal, creando composiciones que evocan el lenguaje visual del cine y dan personalidad al festival.', hero: 'assets/img/el-salon/hero.webp', alt: 'Imagen principal del festival El Salón', video: 'assets/img/el-salon/proceso-1.mp4', galeriaFormato: 'elsalon', galeria: ['assets/img/el-salon/proceso-2.webp','assets/img/el-salon/proceso-3.webp'] },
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
