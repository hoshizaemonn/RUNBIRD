const menu = document.querySelector('#nav');
const toggle = document.querySelector('.toggle');
function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('header') || event.target.closest('a')) setMenu(false);
});
const floating = document.querySelector('.fixed');
const lowerSections = [document.querySelector('.reserve'), document.querySelector('footer')];
const visibility = new Map();
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => visibility.set(entry.target, entry.isIntersecting));
  floating.hidden = [...visibility.values()].some(Boolean);
}, {rootMargin: '12px 0px'});
lowerSections.forEach(section => observer.observe(section));

const bookButton = document.querySelector('.headbook');
const bookMenu = document.querySelector('#bookmenu');
function showBooking(open) {
  bookButton.setAttribute('aria-expanded',String(open));
  bookMenu.hidden = !open;
}
bookButton.addEventListener('click', () => showBooking(bookMenu.hidden));
document.addEventListener('click', event => {
  if (!event.target.closest('.booking') || event.target.closest('a')) showBooking(false);
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && !bookMenu.hidden) {
    showBooking(false);
    bookButton.focus();
  }
});
const header = document.querySelector('header');
addEventListener('scroll', () => header.classList.toggle('scrolled',scrollY>50),{passive:true});
const reveal = new IntersectionObserver(entries => {
  for(const entry of entries) if(entry.isIntersecting) {
    entry.target.classList.add('reveal');
    reveal.unobserve(entry.target);
  }
});
document.querySelectorAll('.feature,.menucards article,.heading,.story').forEach(el=>reveal.observe(el));
const slides = [...document.querySelectorAll('.slide')];
if(slides.length) {
  const dots = [...document.querySelectorAll('.pagination [aria-pressed]')];
  const pause = document.querySelector('.pause');
  let current = 0, timer;
  let playing = !matchMedia('(prefers-reduced-motion:reduce)').matches;
  function display(i) {
    current=(i+slides.length)%slides.length;
    slides.forEach((el,j)=>el.setAttribute('aria-hidden',String(j!==current)));
    dots.forEach((el,j)=>el.setAttribute('aria-pressed',String(j===current)));
    document.querySelector('.chapter b').textContent=String(current+1).padStart(2,'0');
  }
  function restart() {
    clearInterval(timer);
    if(playing && !document.hidden) timer=setInterval(()=>display(current+1),4000);
    pause.textContent=playing?'Ⅱ':'▷';
    pause.setAttribute('aria-label',playing?'自動再生を停止':'自動再生を開始');
  }
  dots.forEach((el,i)=>el.addEventListener('click',()=>{display(i);restart()}));
  pause.addEventListener('click',()=>{playing=!playing;restart()});
  let startX;
  const hero=document.querySelector('.cinema');
  hero.addEventListener('touchstart',event=>{startX=event.changedTouches[0].clientX},{passive:true});
  hero.addEventListener('touchend',event=>{
    const delta=event.changedTouches[0].clientX-startX;
    if(Math.abs(delta)>60){display(current+(delta<0?1:-1));restart()}
  },{passive:true});
  document.addEventListener('visibilitychange',restart);
  restart();
}
const cinema = document.querySelector('.cinema');
if(cinema) new IntersectionObserver(([entry]) => {
  cinema.classList.toggle('in-view',entry.intersectionRatio > 0.6);
}, {threshold:[0,0.6,1]}).observe(cinema);
