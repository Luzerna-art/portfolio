/* Interacción de la Home: las imágenes de categorías aparecen solo en el panel derecho. */
const list = document.querySelector('.home-categories');
const panel = document.querySelector('.home-panel');
const initial = document.querySelector('.panel-initial');
let timer = null;
let imageIndex = 0;

function resetPanel() {
  clearInterval(timer);
  list?.querySelectorAll('a').forEach(link => link.classList.remove('dimmed', 'active'));
  panel?.classList.remove('show-image');
  if (initial) initial.hidden = false;
  panel?.querySelectorAll('.panel-photo').forEach(photo => photo.remove());
}

function activate(category, link) {
  if (!category || !panel || !list) return;

  clearInterval(timer);
  list.querySelectorAll('a').forEach(item => {
    item.classList.toggle('dimmed', item !== link);
    item.classList.toggle('active', item === link);
  });

  panel.querySelectorAll('.panel-photo').forEach(photo => photo.remove());
  imageIndex = 0;
  if (initial) initial.hidden = false;

  category.hover.forEach((src, index) => {
    const photo = document.createElement('img');
    photo.className = `panel-photo${index === 0 ? ' visible' : ''}`;
    photo.src = src;
    photo.alt = `Trabajo de ${category.nombre}`;
    photo.decoding = 'async';
    photo.addEventListener('error', () => {
      const placeholder = document.createElement('div');
      placeholder.className = `image-placeholder panel-photo${index === 0 ? ' visible' : ''}`;
      placeholder.textContent = src;
      photo.replaceWith(placeholder);
    }, { once: true });
    panel.append(photo);
  });

  // La clase activa funde el ojo y muestra las imágenes en el mismo panel.
  panel.classList.add('show-image');
  if (category.hover.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    timer = setInterval(() => {
      const photos = panel.querySelectorAll('.panel-photo');
      if (!photos.length) return;
      photos[imageIndex]?.classList.remove('visible');
      imageIndex = (imageIndex + 1) % photos.length;
      photos[imageIndex]?.classList.add('visible');
    }, 1800);
  }
}

if (list) {
  list.querySelectorAll('a[data-category]').forEach(link => {
    const category = categories.find(item => item.slug === link.dataset.category);
    link.addEventListener('mouseenter', () => activate(category, link));
    link.addEventListener('focus', () => activate(category, link));
    link.addEventListener('mouseleave', () => {
      if (!list.contains(document.activeElement)) resetPanel();
    });
    link.addEventListener('blur', () => {
      if (!list.matches(':hover')) resetPanel();
    });
  });
  list.addEventListener('mouseleave', () => {
    if (!list.contains(document.activeElement)) resetPanel();
  });
}

// Las miniaturas y su rotación existen únicamente en móvil.
const mobileQuery = window.matchMedia('(max-width: 699px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function startMobileThumbs() {
  document.querySelectorAll('.mobile-category-thumb').forEach((img, index) => {
    const category = categories[index];
    if (!category || !category.hover.length) return;
    let next = 0;
    img.src = category.hover[0];
    if (!reducedMotion.matches) {
      const rotate = () => {
        if (!mobileQuery.matches || reducedMotion.matches) return;
        next = (next + 1) % category.hover.length;
        img.src = category.hover[next];
      };
      const id = window.setInterval(rotate, 3000);
      mobileQuery.addEventListener?.('change', event => {
        if (!event.matches) window.clearInterval(id);
      }, { once: true });
    }
  });
}

if (mobileQuery.matches) startMobileThumbs();

// Precarga las imágenes del hover cuando el navegador tenga tiempo libre.
const preload = () => categories.forEach(category => category.hover.forEach(src => {
  const image = new Image();
  image.src = src;
}));
if ('requestIdleCallback' in window) requestIdleCallback(preload);
else window.addEventListener('load', () => window.setTimeout(preload, 500));
