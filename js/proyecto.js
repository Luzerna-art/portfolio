const slug=new URLSearchParams(location.search).get('p');
const project=projects[slug];
const main=document.querySelector('#project-content');
if(!project){document.title='Proyecto no encontrado · Luzerna';main.innerHTML='<div class="not-found"><h1>Este proyecto no está disponible.</h1><a href="index.html">Volver a la Home →</a></div>';}
else {
 document.title=`${project.titulo} · Luzerna`;
 const category=categories.find(c=>c.slug===project.categoriaPrincipal);
 const sequence=category.proyectos.map(x=>x.slug);const index=sequence.indexOf(slug);const nextSlug=sequence[(index+1)%sequence.length];const nextProject=projects[nextSlug];
 const otherCategories=categories.filter(c=>c.slug!==project.categoriaPrincipal);
 const meta=[['Año',project.año],['Contexto',project.contexto],['Herramientas',project.herramientas]].filter(([,value])=>value);
 if(project.rol)meta.push(['Rol',project.rol]);
 const gallery=(project.galeria||[]).map((src,i)=>`<div class="gallery-item ${project.galeriaFormato==='vertical'?'gallery-portrait':''}">${imageMarkup(src,`${project.titulo}, imagen de proceso ${i+1}`,project.galeriaFormato==='vertical'?'1447 / 2048':i%5<3?'4 / 3':'5 / 3')}</div>`).join('');
 const video=project.video&&!project.video.startsWith('[')?`<video controls muted preload="metadata"><source src="${project.video}"></video>`:'';
 const galleryStyle=project.galeriaFormato==='vertical'?'<style>.gallery-item.gallery-portrait{grid-column:span 2;aspect-ratio:1447/2048}@media(max-width:699px){.gallery-item.gallery-portrait{grid-column:1;aspect-ratio:1447/2048}}</style>':'';
 main.innerHTML=`${galleryStyle}<a class="project-back-top" href="categoria.html?c=${category.slug}">← Volver a ${category.nombre}</a><div class="project-hero">${imageMarkup(project.hero,project.alt,'3 / 1',true)}</div><h1 class="project-title">${project.titulo}</h1><div class="project-meta">${meta.map(([label,value])=>`<div><span>${label}</span><p>${value}</p></div>`).join('')}</div><section class="concept"><span class="eyebrow">Concepto</span><p>${project.concepto}</p></section><section class="process"><span class="eyebrow">Proceso</span>${video}<div class="process-gallery">${gallery}</div></section><nav class="project-bottom" aria-label="Más proyectos"><a class="next-project" href="proyecto.html?p=${nextSlug}">Siguiente proyecto →</a><div>${otherCategories.map(c=>`<a href="categoria.html?c=${c.slug}">${c.nombre} →</a>`).join('')}</div></nav>`;
}
