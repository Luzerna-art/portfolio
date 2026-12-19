// Los enlaces externos se mantienen centralizados en data.js.
document.querySelectorAll('[data-social]').forEach(link=>{const key=link.dataset.social;link.href=site[key]||'#';if(!site[key]||site[key].startsWith('['))link.removeAttribute('target');});
const activeLabel=document.querySelector('#active-tool');const thumbs=document.querySelector('#tool-thumbs');const buttons=document.querySelectorAll('[data-tool]');
function selectTool(name){buttons.forEach(b=>{const active=b.dataset.tool===name;b.setAttribute('aria-pressed',String(active));});activeLabel.textContent=name;thumbs.classList.add('changing');window.setTimeout(()=>{thumbs.innerHTML=(tools[name]||[]).map((src,i)=>`<div class="tool-thumb">${imageMarkup(src,`Trabajo realizado con ${name}, ejemplo ${i+1}`,'4 / 3')}</div>`).join('');thumbs.classList.remove('changing');},120);}
buttons.forEach(b=>b.addEventListener('click',()=>selectTool(b.dataset.tool)));
selectTool('Procreate');
