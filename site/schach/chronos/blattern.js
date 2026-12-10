'use strict';

const reader = document.querySelector('.lesepult');
const media = matchMedia('(max-width: 720px)');
const images = [...reader.querySelectorAll('.buchseiten img')];
const stage = reader.querySelector('.buchseiten');
const back = reader.querySelector('[data-step="-1"]');
const next = reader.querySelector('[data-step="1"]');
const picker = reader.querySelector('select');
const status = reader.querySelector('output');
const pageCount = Number(picker.options.length);
let page = 1;

if (new URLSearchParams(location.search).get('embed') === '1') {
  document.body.classList.add('einbettung');
}

function openingPage(number) {
  if (media.matches || number === 1) return number;
  return number - number % 2;
}

function readPage(number, writeHistory = true) {
  page = openingPage(Math.max(1, Math.min(number, pageCount)));
  const double = !media.matches && page > 1 && page < pageCount;
  images.forEach((image, index) => {
    image.hidden = index === 1 && !double;
    if (image.hidden) return;
    const displayed = page + index;
    image.src = reader.dataset.pages + '/' + String(displayed).padStart(2, '0') + '.webp';
    image.alt = 'Magazinseite ' + displayed + ' von ' + pageCount;
  });
  stage.classList.toggle('einzeln', !double);
  picker.value = String(page);
  back.disabled = page === 1;
  next.disabled = page + Number(double) >= pageCount;
  status.textContent = double ? 'Seiten ' + page + '–' + (page + 1) + ' von ' + pageCount
    : 'Seite ' + page + ' von ' + pageCount;
  if (writeHistory) history.replaceState(null, '', '#seite-' + page);
}

function fromHash() {
  const match = /^#seite-(\d+)$/.exec(location.hash);
  readPage(match ? Number(match[1]) : 1, false);
}

function move(step) {
  if ((step < 0 && back.disabled) || (step > 0 && next.disabled)) return;
  const offset = media.matches || page === 1 ? 1 : 2;
  readPage(page + step * offset);
}

back.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
picker.addEventListener('change', () => readPage(Number(picker.value)));
reader.addEventListener('keydown', event => {
  if (event.target === picker) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  move(event.key === 'ArrowLeft' ? -1 : 1);
});
media.addEventListener('change', () => readPage(page));
window.addEventListener('hashchange', fromHash);
fromHash();
