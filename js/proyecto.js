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
    const ratio=project.galeriaFormato==='natural'
      ?(project.galeriaRatios?.[i]||'4 / 3')
      :project.galeriaFormato==='vertical'
        ?'1447 / 2048'
        :i%5<3?'4 / 3':'5 / 3';
    const isVideo=/\\.(mp4|webm|ogg)$/i.test(src);
    const videoType=src.toLowerCase().endsWith('.webm')?'video/webm':src.toLowerCase().endsWith('.ogg')?'video/ogg':'video/mp4';
    const media=isVideo
      ?`<video controls muted playsinline preload="metadata"><source src="${src}" type="${videoType}"></video>`
      :imageMarkup(src,`${project.titulo}, imagen de proceso ${i+1}`,ratio);
    return `<div class="gallery-item gallery-item-${i+1} ${project.galeriaFormato==='vertical'?'gallery-portrait':''}">${media}</div>`;
  }).join('');

  const video=project.video&&!project.video.startsWith('[')
    ?`<video controls muted preload="metadata"><source src="${project.video}"></video>`
    :'';

  const galleryStyle=project.galeriaFormato==='elsalon'
    ?'<style>.process>video{display:block!important;width:100%!important;height:auto!important;max-height:80vh!important;object-fit:contain!important;margin:0 0 clamp(12px,1.5vw,24px)!important;background:transparent!important}.process-gallery{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:clamp(280px,38vw,560px)!important;gap:clamp(12px,1.5vw,24px)!important;align-items:stretch!important}.process-gallery .gallery-item{grid-column:span 1!important;grid-row:1!important;min-width:0!important;min-height:0!important;height:100%!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important;background:transparent!important}.process-gallery .gallery-item img{display:block!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:contain!important;object-position:center!important}@media(max-width:700px){.process-gallery{grid-template-columns:1fr!important;grid-template-rows:auto auto!important}.process-gallery .gallery-item{grid-column:1!important;grid-row:auto!important;height:auto!important}.process-gallery .gallery-item img{width:100%!important;height:auto!important;max-height:560px!important}.process>video{max-height:none!important}}</style>'
    :project.galeriaFormato==='ohno'
    ?'<style>.process-gallery{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;grid-template-rows:clamp(280px,38vw,560px)!important;gap:clamp(12px,1.5vw,24px)!important;align-items:stretch!important}.process-gallery .gallery-item{grid-column:span 1!important;grid-row:1!important;min-width:0!important;min-height:0!important;height:100%!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important;background:transparent!important}.process-gallery .gallery-item img{display:block!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:contain!important;object-position:center!important}@media(max-width:700px){.process-gallery{grid-template-columns:1fr!important;grid-template-rows:repeat(3,auto)!important}.process-gallery .gallery-item{grid-column:1!important;grid-row:auto!important;height:auto!important}.process-gallery .gallery-item img{width:100%!important;height:auto!important;max-height:560px!important}}</style>'
    :project.galeriaFormato==='croma'
    ?'<style>.process-gallery{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:auto auto!important;gap:clamp(12px,1.5vw,24px)!important;align-items:stretch!important}.process-gallery .gallery-item{grid-column:span 1!important;aspect-ratio:16/9!important;min-width:0!important;min-height:0!important;overflow:hidden!important;display:flex!important;align-items:center!important;justify-content:center!important;background:transparent!important}.process-gallery .gallery-item-3{grid-column:1 / -1!important;aspect-ratio:16/9!important}.process-gallery .gallery-item img,.process-gallery .gallery-item video{display:block!important;width:100%!important;height:100%!important;max-height:none!important;object-fit:contain!important;object-position:center!important}.process-gallery .gallery-item-3 video{object-fit:contain!important}@media(max-width:700px){.process-gallery{grid-template-columns:1fr!important}.process-gallery .gallery-item,.process-gallery .gallery-item-3{grid-column:1!important;aspect-ratio:16/9!important}}</style>'
    :project.galeriaFormato==='vertical'
    ?'<style>.gallery-item.gallery-portrait{grid-column:span 2;aspect-ratio:1447/2048}@media(max-width:699px){.gallery-item.gallery-portrait{grid-column:1;aspect-ratio:1447/2048}}</style>'
    :project.galeriaFormato==='natural'
      ?'<style>.process-gallery{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;grid-auto-rows:clamp(210px,25vw,360px)!important;gap:clamp(10px,1.5vw,24px)!important;align-items:stretch!important}.process-gallery .gallery-item{grid-column:span 2!important;aspect-ratio:auto!important;height:100%!important;min-height:0!important;overflow:hidden!important;background:transparent!important;display:flex!important;align-items:center!important;justify-content:center!important}.process-gallery .gallery-item-1,.process-gallery .gallery-item-2{grid-column:span 1!important}.process-gallery .gallery-item img{display:block!important;width:100%!important;height:100%!important;max-height:none!important;aspect-ratio:auto!important;object-fit:contain!important;object-position:center!important}@media(max-width:700px){.process-gallery{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:clamp(190px,42vw,280px)!important}.process-gallery .gallery-item-1,.process-gallery .gallery-item-2{grid-column:span 1!important}.process-gallery .gallery-item{grid-column:span 1!important}}@media(max-width:460px){.process-gallery{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:190px!important}}</style>'
      :'';

  // Ajuste exclusivo para proyectos cuyo hero debe verse completo, sin recortes.
  const heroStyle=project.heroFit==='contain'
    ?'<style>.project-hero img{object-fit:contain!important;object-position:center!important}</style>'
    :'';
  const mediaFitStyle='<style>.process-gallery .gallery-item img{object-fit:contain!important;object-position:center!important;background:transparent!important}.process-gallery .gallery-item video{object-fit:contain!important;object-position:center!important}</style>';

  main.innerHTML=`${galleryStyle}${heroStyle}${mediaFitStyle}<a class="project-back-top" href="categoria.html?c=${category.slug}">← Volver a ${category.nombre}</a><div class="project-hero">${imageMarkup(project.hero,project.alt,'3 / 1',true)}</div><h1 class="project-title">${project.titulo}</h1><div class="project-meta">${meta.map(([label,value])=>`<div><span>${label}</span><p>${value}</p></div>`).join('')}</div><section class="concept"><span class="eyebrow">Concepto</span><p>${project.concepto}</p></section><section class="process"><span class="eyebrow">Proceso</span>${video}<div class="process-gallery">${gallery}</div></section><nav class="project-bottom" aria-label="Más proyectos"><a class="next-project" href="proyecto.html?p=${nextSlug}">Siguiente proyecto →</a><div>${otherCategories.map(c=>`<a href="categoria.html?c=${c.slug}">${c.nombre} →</a>`).join('')}</div></nav>`;
}
