const gallery = document.querySelector('#main-img');
const panels = [...gallery.querySelectorAll('.fv-panel')];
const numbers = [...gallery.querySelectorAll('.fv-numbers button')];
const chapter = gallery.querySelector('.fv-chapter span');
const pause = gallery.querySelector('.fv-pause');
const interval = 4000;
let active = 0;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let remaining = interval;
let deadline = 0;
let timer;

function schedule() {
  clearTimeout(timer);
  const running = playing && !document.hidden;
  gallery.toggleAttribute('data-paused', !running);
  pause.textContent = playing ? 'Ⅱ' : '▷';
  pause.setAttribute('aria-label', playing ? '自動再生を停止' : '自動再生を開始');
  if (running) {
    deadline = performance.now() + remaining;
    timer = setTimeout(() => show(active + 1), remaining);
  }
}

function show(index) {
  active = (index + panels.length) % panels.length;
  panels.forEach((panel, i) => panel.setAttribute('aria-hidden', String(i !== active)));
  numbers.forEach((button, i) => button.setAttribute('aria-pressed', String(i === active)));
  chapter.textContent = String(active + 1).padStart(2, '0');
  remaining = interval;
  schedule();
}

function freeze() {
  if (!gallery.hasAttribute('data-paused')) remaining = Math.max(0, deadline - performance.now());
}

pause.addEventListener('click', () => {
  freeze();
  playing = !playing;
  schedule();
});
numbers.forEach((button,i) => button.addEventListener('click', () => {
  if (i !== active) show(i);
}));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) freeze();
  schedule();
});
let touchX;
gallery.addEventListener('touchstart', e => {touchX = e.changedTouches[0].clientX}, {passive:true});
gallery.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 60) show(active + (dx < 0 ? 1 : -1));
}, {passive:true});
gallery.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    show(active + (e.key === 'ArrowRight' ? 1 : -1));
  }
});
schedule();
