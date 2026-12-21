const slug = new URLSearchParams(location.search).get('c');
const category = categories.find(c=>c.slug===slug);
const main = document.querySelector('#category-content');
if(!category){ document.title='Categoría no encontrada · Luzerna'; main.innerHTML='<div class="not-found"><h1>Esta categoría no está disponible.</h1><a href="index.html">Volver a la Home →</a></div>'; }
else {
 document.title=`${category.nombre} · Luzerna`;
 const cards=category.proyectos.map((entry,i)=>{const p=projects[entry.slug];return p?projectCard({...p,slug:entry.slug},i+1,entry.layout,entry.also):''}).join('');
 const currentIndex=categories.indexOf(category);
 const previous=categories[(currentIndex-1+categories.length)%categories.length];
 const next=categories[(currentIndex+1)%categories.length];
 main.innerHTML=`<h1 class="page-title">${category.nombre}</h1><div class="category-grid">${cards}</div><nav class="category-pagination" aria-label="Navegación entre categorías"><a class="category-previous" href="categoria.html?c=${previous.slug}">← ${previous.nombre}</a><a class="category-next" href="categoria.html?c=${next.slug}">${next.nombre} →</a></nav>`;
}
