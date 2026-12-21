const slug=new URLSearchParams(location.search).get('p');
const project=projects[slug];
const main=document.querySelector('#project-content');

if(!project){
  document.title='Proyecto no encontrado · Luzerna';
  main.innerHTML='<div class="not-found"><h1>Este proyecto no está disponible.</h1><a href="index.html">Volver a la Home →</a></div>';
}else{
  document.title=`${project.titulo} · Luzerna`;
  const category=categories.find(c=>c.slug===project.categoriaPrincipal);
  const sequence=category.proyectos.map(x=>x.slug);
  const index=sequence.indexOf(slug);
  const nextSlug=sequence[(index+1)%sequence.length];
  const otherCategories=categories.filter(c=>c.slug!==project.categoriaPrincipal);
  const meta=[['Año',project.año],['Contexto',project.contexto],['Herramientas',project.herramientas]].filter(([,value])=>value);
  if(project.rol)meta.push(['Rol',project.rol]);

  const gallery=(project.galeria||[]).map((src,i)=>{
    const isVideo=/\.(mp4|webm)$/i.test(src);
    const media=isVideo
      ?`<video controls muted playsinline preload="metadata"><source src="${src}" type="${src.toLowerCase().endsWith('.webm')?'video/webm':'video/mp4'}"></video>`
      :imageMarkup(src,`${project.titulo}, imagen de proceso ${i+1}`,'4 / 3');
    return `<div class="gallery-item">${media}</div>`;
  }).join('');

  const video=project.video&&!project.video.startsWith('[')
    ?`<video class="process-feature-video" controls muted playsinline preload="metadata"><source src="${project.video}" type="${project.video.toLowerCase().endsWith('.webm')?'video/webm':'video/mp4'}"></video>`
    :'';

  const galleryLayouts={
    pecados:'.process-gallery{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:18px!important}.process-gallery .gallery-item{grid-column:auto!important;aspect-ratio:auto!important;background:transparent!important;display:flex;align-items:center;justify-content:center}.process-gallery img{width:100%;height:auto;max-height:620px;object-fit:contain!important;background:transparent!important}',
    tke:'.process-gallery{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:16px!important}.process-gallery .gallery-item{grid-column:auto!important;aspect-ratio:4/3!important;background:transparent!important}.process-gallery img{width:100%;height:100%;object-fit:contain!important;background:transparent!important}',
    noodo:'.process-gallery{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:12px!important}.process-gallery .gallery-item{grid-column:auto!important;aspect-ratio:4/3!important;background:transparent!important}.process-gallery img{width:100%;height:100%;object-fit:contain!important;background:transparent!important}',
    ohno:'.process-gallery{grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-auto-rows:clamp(260px,30vw,440px)!important;gap:18px!important}.process-gallery .gallery-item{grid-column:auto!important;grid-row:auto!important;aspect-ratio:auto!important;height:100%!important;background:transparent!important;display:flex;align-items:center;justify-content:center}.process-gallery img{width:100%;height:100%;object-fit:contain!important;background:transparent!important}',
    peak:'.process-gallery{grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-auto-rows:auto!important;align-items:start!important;gap:16px!important}.process-gallery .gallery-item{grid-column:auto!important;grid-row:auto!important;aspect-ratio:auto!important;height:auto!important;min-height:0!important;background:transparent!important;display:block!important;overflow:visible!important}.process-gallery .gallery-item img{display:block!important;width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important;background:transparent!important}',
    croma:'.process-gallery{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:16px!important}.process-gallery .gallery-item{grid-column:auto!important;aspect-ratio:16/9!important;background:transparent!important}.process-gallery .gallery-item:last-child{grid-column:1/-1!important;aspect-ratio:21/9!important}.process-gallery img,.process-gallery video{width:100%;height:100%;object-fit:contain!important;background:transparent!important}',
    elsalon:'.process-feature-video{display:block;width:min(100%,1100px);max-height:65vh;object-fit:contain;margin:0 auto 20px;background:transparent}.process-gallery{width:min(100%,1200px);margin:0 auto;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px!important}.process-gallery .gallery-item{grid-column:auto!important;aspect-ratio:4/3!important;background:transparent!important}.process-gallery img{width:100%;height:100%;object-fit:contain!important;background:transparent!important}'
  };
  const responsiveStyle='<style>@media(max-width:700px){.process-gallery{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:auto!important}.process-gallery .gallery-item{height:auto!important;aspect-ratio:4/3!important}.process-gallery .gallery-item img,.process-gallery .gallery-item video{height:100%!important;max-height:420px!important;object-fit:contain!important}}@media(max-width:460px){.process-gallery{grid-template-columns:1fr!important}.process-gallery .gallery-item{grid-column:1!important;aspect-ratio:auto!important}.process-gallery .gallery-item img{height:auto!important;max-height:560px!important}}.project-hero img{object-position:center!important}</style>';
  const peakResponsiveStyle='<style>@media(max-width:700px){.process-gallery{grid-template-columns:repeat(2,minmax(0,1fr))!important}.process-gallery .gallery-item{aspect-ratio:auto!important;height:auto!important}.process-gallery .gallery-item img{height:auto!important;max-height:none!important;object-fit:contain!important}}@media(max-width:460px){.process-gallery{grid-template-columns:1fr!important}.process-gallery .gallery-item{aspect-ratio:auto!important}.process-gallery .gallery-item img{height:auto!important;max-height:none!important}}</style>';
  const galleryStyle=project.galeriaFormato==='peak'
    ?`<style>${galleryLayouts.peak}</style>${peakResponsiveStyle}`
    :galleryLayouts[project.galeriaFormato]
    ?`<style>${galleryLayouts[project.galeriaFormato]}</style>${responsiveStyle}`
    :'';
  const heroStyle=project.heroFit==='contain'
    ?'<style>.project-hero{background:var(--placeholder-dark)!important}.project-hero img{object-fit:contain!important;object-position:center!important}</style>'
    :'';

  main.innerHTML=`${galleryStyle}${heroStyle}<a class="project-back-top" href="categoria.html?c=${category.slug}">← Volver a ${category.nombre}</a><div class="project-hero">${imageMarkup(project.hero,project.alt,'3 / 1',true)}</div><h1 class="project-title">${project.titulo}</h1><div class="project-meta">${meta.map(([label,value])=>`<div><span>${label}</span><p>${value}</p></div>`).join('')}</div><section class="concept"><span class="eyebrow">Concepto</span><p>${project.concepto}</p></section><section class="process"><span class="eyebrow">Proceso</span>${video}<div class="process-gallery">${gallery}</div></section><nav class="project-bottom" aria-label="Más proyectos"><a class="next-project" href="proyecto.html?p=${nextSlug}">Siguiente proyecto →</a><div>${otherCategories.map(c=>`<a href="categoria.html?c=${c.slug}">${c.nombre} →</a>`).join('')}</div></nav>`;
}


  // Lightbox: ampliar las imágenes del hero y de la galería.
  const lightbox = document.createElement('div');
  lightbox.className = 'project-lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-label', 'Imagen ampliada');
  lightbox.innerHTML = `
    <button class="project-lightbox-close" type="button" aria-label="Cerrar imagen">×</button>
    <img class="project-lightbox-image" alt="">
  `;
  document.body.appendChild(lightbox);

  const lightboxImage = lightbox.querySelector('.project-lightbox-image');
  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    lightboxImage.removeAttribute('src');
    document.body.classList.remove('lightbox-open');
  };

  main.addEventListener('click', event => {
    const image = event.target.closest('.project-hero img, .process-gallery img');
    if (!image) return;
    event.preventDefault();
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt || `Imagen ampliada de ${project.titulo}`;
    lightbox.classList.add('is-open');
    document.body.classList.add('lightbox-open');
  });

  lightbox.addEventListener('click', event => {
    if (event.target === lightbox || event.target.closest('.project-lightbox-close')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });
