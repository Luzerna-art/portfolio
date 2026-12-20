/* Navegación, pie de página, placeholders y entrada progresiva. */
(function () {
  const categoryLinks = categories.map(c => `<a href="categoria.html?c=${c.slug}">${c.nombre}</a>`).join('');
  const nav = document.querySelector('[data-site-nav]');
  if (nav) nav.innerHTML = `<a class="brand" href="index.html" aria-label="Luzerna, inicio"><svg class="brand-eye" viewBox="0 0 42 42" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M21 2v7M21 33v7M2 21h7M33 21h7M7 7l5 5M30 30l5 5M35 7l-5 5M12 30l-5 5"/><ellipse cx="21" cy="21" rx="10" ry="7"/><circle cx="21" cy="21" r="2.5" fill="currentColor"/></g></svg><span>LUZERNA</span></a><button class="menu-toggle" aria-expanded="false" aria-controls="mobile-menu">Menú</button><div class="nav-links">${categoryLinks}<a href="contacto.html">About/Contacto</a></div><div class="mobile-menu" id="mobile-menu" aria-hidden="true">${categoryLinks}<a href="contacto.html">About/Contacto</a></div>`;
  const footer = document.querySelector('[data-site-footer]');
  if (footer) footer.innerHTML = `<div class="footer-skills"><span>Skills:</span> ${site.skills.join(' · ')}</div><div class="footer-links"><a href="mailto:${site.email}">${site.email}</a><a href="${site.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${site.linktree}" target="_blank" rel="noopener">Linktree</a><a href="${site.behance}" target="_blank" rel="noopener">Behance</a></div>`;
  const current = document.body.dataset.page;
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if ((current === 'contacto' && href === 'contacto.html') || (current === 'categoria' && href.includes(new URLSearchParams(location.search).get('c'))) ) a.classList.add('current');
  });
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  function closeMenu(){ if(!toggle || !menu) return; toggle.setAttribute('aria-expanded','false'); menu.classList.remove('open'); menu.setAttribute('aria-hidden','true'); document.body.classList.remove('menu-open'); }
  if(toggle && menu){ toggle.addEventListener('click',()=>{ const open=toggle.getAttribute('aria-expanded')!=='true'; toggle.setAttribute('aria-expanded',String(open)); menu.classList.toggle('open',open); menu.setAttribute('aria-hidden',String(!open)); document.body.classList.toggle('menu-open',open); }); document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();}); menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu)); }
  // Delegación: también cubre imágenes insertadas después por los scripts de página.
  document.addEventListener('error', event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.matches('img[data-placeholder]')) return;
    const box = document.createElement('div');
    box.className = 'image-placeholder ' + (img.className || '');
    box.style.aspectRatio = img.dataset.ratio || '3 / 1';
    box.textContent = img.dataset.placeholder || img.getAttribute('src');
    img.replaceWith(box);
  }, true);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('reduced-motion');
  requestAnimationFrame(()=>document.body.classList.add('is-ready'));
})();

function imageMarkup(src, alt, ratio, eager=false) {
  return `<img src="${src}" alt="${alt}" data-placeholder="${src}" data-ratio="${ratio}" ${eager?'':'loading="lazy"'} decoding="async">`;
}
function projectCard(project, number, layout, also=false) {
  return `<a class="project-card layout-${layout}" href="proyecto.html?p=${project.slug}"><div class="project-image">${imageMarkup(project.portada || project.hero,project.alt,layout==='narrow'?'7 / 10':layout==='full'?'3 / 1':'5 / 3')}</div><div class="project-caption"><div><span class="project-name"><span class="project-number">${String(number).padStart(2,'0')}</span> ${project.titulo}</span><span class="project-subtitle">${project.subtitulo}</span>${also?'<span class="also-tag">También en Ilustración</span>':''}</div><span class="project-visit">Ver proyecto <span aria-hidden="true">⟶</span></span></div></a>`;
}
