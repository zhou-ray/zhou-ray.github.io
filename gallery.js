const viewer = document.querySelector('#viewer');
const photos = [...document.querySelectorAll('.gallery .photo')];
const image = viewer.querySelector('img');
let current = 0;

function show(index) {
  current = (index + photos.length) % photos.length;
  image.alt = photos[current].querySelector('img').alt;
  image.src = photos[current].href;
  viewer.querySelector('output').textContent = (current + 1) + ' / ' + photos.length;
}

photos.forEach((photo, index) => {
  photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || !viewer.showModal) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  });
});
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.querySelector('.prev').onclick = () => show(current - 1);
viewer.querySelector('.next').onclick = () => show(current + 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
};
let start;
image.ontouchstart = event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
};
image.ontouchend = event => {
  if (!start) return;
  const end = event.changedTouches[0];
  const dx = end.clientX - start.clientX;
  if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - start.clientY))) {
    show(current + (dx < 0 ? 1 : -1));
  }
  start = null;
};
image.addEventListener('load', () => image.classList.add('reveal'));
image.addEventListener('animationend', () => image.classList.remove('reveal'));
