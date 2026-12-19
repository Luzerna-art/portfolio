/* Estados de hover/foco de las categorías de la Home. */
const list = document.querySelector('.home-categories');
const panel = document.querySelector('.home-panel');
const initial = document.querySelector('.panel-initial');
let timer = null, activeImages = [], imageIndex = 0;
function resetPanel(){ clearInterval(timer); list?.querySelectorAll('a').forEach(a=>a.classList.remove('dimmed','active')); panel?.classList.remove('show-image'); if(initial) initial.hidden=false; panel?.querySelectorAll('.panel-photo').forEach(n=>n.remove()); }
function activate(cat, link){
  if(!panel || !list) return;
  clearInterval(timer); list.querySelectorAll('a').forEach(a=>a.classList.toggle('dimmed',a!==link)); list.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a===link));
  activeImages=cat.hover; imageIndex=0; panel.querySelectorAll('.panel-photo').forEach(n=>n.remove()); if(initial)initial.hidden=true;
  activeImages.forEach((src,i)=>{const img=document.createElement('img');img.className='panel-photo'+(i===0?' visible':'');img.src=src;img.alt=`Trabajo de ${cat.nombre}`;img.addEventListener('error',()=>{img.replaceWith(Object.assign(document.createElement('div'),{className:'image-placeholder panel-photo visible',textContent:src}));});panel.append(img);});
  panel.classList.add('show-image');
  if(activeImages.length>1) timer=setInterval(()=>{const photos=panel.querySelectorAll('.panel-photo');if(!photos.length)return;photos[imageIndex].classList.remove('visible');imageIndex=(imageIndex+1)%photos.length;photos[imageIndex].classList.add('visible');},1800);
}
if(list){list.querySelectorAll('a').forEach(link=>{const cat=categories.find(c=>c.slug===link.dataset.category);link.addEventListener('mouseenter',()=>activate(cat,link));link.addEventListener('focus',()=>activate(cat,link));link.addEventListener('mouseleave',()=>{if(!list.contains(document.activeElement))resetPanel();});link.addEventListener('blur',()=>{if(!list.matches(':hover'))resetPanel();});});list.addEventListener('mouseleave',()=>{if(!list.contains(document.activeElement))resetPanel();});}
// En móvil, cada fila muestra una miniatura que cambia periódicamente.
document.querySelectorAll('.mobile-category-thumb').forEach((img,i)=>{const cat=categories[i];let n=0;setInterval(()=>{n=(n+1)%cat.hover.length;img.src=cat.hover[n];img.dataset.placeholder=cat.hover[n];},3000);});
