const thumbs = [...document.querySelectorAll('.highlights a')];
const preview = document.querySelector('.preview a');
const controls = document.querySelector('.controls');
const counter = controls.querySelector('output');
let position = 0;
const number = n => String(n).padStart(2, '0');

function selectPhoto(index) {
  const target = (index + thumbs.length) % thumbs.length;
  if (target === position) return;
  position = target;
  const selected = thumbs[position];
  thumbs.forEach(link => link.classList.toggle('selected', link === selected));
  const photo = selected.querySelector('img').cloneNode();
  photo.sizes = '(max-width:800px) 88vw, 48vw';
  preview.href = selected.href;
  preview.replaceChildren(photo);
  counter.textContent = number(position + 1) + ' / ' + number(thumbs.length);
}
thumbs.forEach((link, index) => {
  link.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') selectPhoto(index);
  });
  link.addEventListener('focus', () => selectPhoto(index));
});
const [previous, next] = controls.querySelectorAll('button');
previous.onclick = () => selectPhoto(position - 1);
next.onclick = () => selectPhoto(position + 1);
document.querySelector('.personal').addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  selectPhoto(position + (event.key === 'ArrowRight' ? 1 : -1));
  if (thumbs.includes(event.target)) thumbs[position].focus();
});
thumbs[0].classList.add('selected');
controls.hidden = false;

let origin;
preview.addEventListener('pointerdown', event => {
  origin = event.pointerType === 'touch' && event.isPrimary ? event : null;
});
preview.addEventListener('pointercancel', () => { origin = null; });
preview.addEventListener('pointerup', event => {
  if (!origin) return;
  const dx = event.clientX - origin.clientX;
  const dy = event.clientY - origin.clientY;
  origin = null;
  if (Math.abs(dx) <= Math.max(45, Math.abs(dy))) return;
  selectPhoto(position + (dx < 0 ? 1 : -1));
  const blockTap = click => click.preventDefault();
  preview.addEventListener('click', blockTap, {once:true});
  setTimeout(() => preview.removeEventListener('click', blockTap), 350);
});
