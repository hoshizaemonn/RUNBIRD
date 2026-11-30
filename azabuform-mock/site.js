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
const inlineBooking = matchMedia("(min-width: 1180px)");
function showBooking(open) {
  open = open || inlineBooking.matches;
  bookButton.setAttribute('aria-expanded',String(open));
  bookMenu.hidden = !open;
}
inlineBooking.addEventListener('change', () => showBooking(false));
showBooking(false);
bookButton.addEventListener('click', () => showBooking(bookMenu.hidden));
document.addEventListener('click', event => {
  if (!event.target.closest('.booking') || event.target.closest('a')) showBooking(false);
});
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && !bookMenu.hidden && !inlineBooking.matches) {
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
const cinema = document.querySelector('.cinema');
if(cinema) new IntersectionObserver(([entry]) => {
  cinema.classList.toggle('in-view',entry.intersectionRatio > 0.6);
}, {threshold:[0,0.6,1]}).observe(cinema);
