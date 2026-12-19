const slug = new URLSearchParams(location.search).get('c');
const category = categories.find(c=>c.slug===slug);
const main = document.querySelector('#category-content');
if(!category){ document.title='Categoría no encontrada · Luzerna'; main.innerHTML='<div class="not-found"><h1>Esta categoría no está disponible.</h1><a href="index.html">Volver a la Home →</a></div>'; }
else {
 document.title=`${category.nombre} · Luzerna`;
 const cards=category.proyectos.map((entry,i)=>{const p=projects[entry.slug];return p?projectCard({...p,slug:entry.slug},i+1,entry.layout,entry.also):''}).join('');
 const next=categories[(categories.indexOf(category)+1)%categories.length];
 main.innerHTML=`<h1 class="page-title">${category.nombre}</h1><div class="category-grid">${cards}</div><div class="next-category"><a href="categoria.html?c=${next.slug}">Siguiente categoría →</a></div>`;
}
