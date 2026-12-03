const dialog = document.querySelector('#project-dialog');
const title = document.querySelector('#detail-title');
const stack = document.querySelector('#detail-stack');
const lead = document.querySelector('#detail-lead');
const notes = document.querySelector('#detail-notes');
const gallery = document.querySelector('#project-gallery');
const emptyState = document.querySelector('#media-empty');
const mediaList = document.querySelector('#detail-media');
let previousHash = '';
let opener;

function mediaFigure(item) {
  const figure = document.createElement('figure');
  if (item.type === 'video') {
    const video = document.createElement('video');
    video.src = item.src;
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    if (item.poster) video.poster = item.poster;
    video.setAttribute('aria-label', item.caption);
    figure.append(video);
  } else {
    const imageLink = document.createElement('a');
    imageLink.href = item.src;
    imageLink.target = '_blank';
    imageLink.rel = 'noopener';
    imageLink.setAttribute('aria-label', '查看原图：' + item.caption);
    const image = document.createElement('img');
    image.src = item.src;
    image.alt = item.caption;
    imageLink.append(image);
    figure.append(imageLink);
  }
  const caption = document.createElement('figcaption');
  caption.textContent = item.caption;
  figure.append(caption);
  return figure;
}

function openProject(key, button) {
  if (!Object.hasOwn(projects, key) || dialog.open) return;
  const project = projects[key];
  opener = button;
  title.textContent = project.title;
  stack.textContent = project.stack;
  lead.textContent = project.lead;
  notes.replaceChildren(...project.notes.map((text) => {
    const item = document.createElement('li');
    item.textContent = text;
    return item;
  }));
  const media = project.media ?? [];
  mediaList.replaceChildren(...media.map(mediaFigure));
  gallery.hidden = !project.media;
  emptyState.hidden = media.length !== 0;
  previousHash = button ? window.location.hash : '#projects';
  if (window.location.hash !== '#' + key) history.replaceState(null, '', '#' + key);
  dialog.showModal();
  dialog.scrollTop = 0;
}

document.querySelectorAll('[data-project]').forEach((button) => {
  button.addEventListener('click', () => openProject(button.dataset.project, button));
});

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  mediaList.replaceChildren();
  history.replaceState(null, '', previousHash || location.pathname + location.search);
  if (opener) opener.focus({ preventScroll: true });
});

function openFromHash() {
  openProject(window.location.hash.slice(1));
}
window.addEventListener('hashchange', openFromHash);
openFromHash();

const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
document.querySelectorAll('.reactive').forEach((element) => {
  const positionGlow = (event) => {
    const box = element.getBoundingClientRect();
    element.style.setProperty('--mx', (event.clientX - box.left) + 'px');
    element.style.setProperty('--my', (event.clientY - box.top) + 'px');
  };
  element.addEventListener('pointermove', (event) => {
    if (motion.matches) positionGlow(event);
  });
  element.addEventListener('pointerdown', (event) => {
    if (!motion.matches || event.button !== 0) return;
    positionGlow(event);
    const pulse = document.createElement('span');
    pulse.className = 'pulse';
    pulse.setAttribute('aria-hidden', 'true');
    element.append(pulse);
    pulse.addEventListener('animationend', () => pulse.remove(), { once: true });
  });
});
