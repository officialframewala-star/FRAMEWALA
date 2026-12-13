const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const menu = $('.menu');
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', open);
  $('#nav').classList.toggle('open', open);
};
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -5% 0px' });
  $$('.reveal').forEach((el) => io.observe(el));
} else $$('.reveal').forEach((el) => el.classList.add('in'));

// Skeleton shimmer stays until each image has loaded (or failed).
$$('.ph img').forEach((img) => {
  const done = () => img.parentElement.classList.add('ready');
  if (img.complete) done();
  else { img.addEventListener('load', done); img.addEventListener('error', done); }
});

let timer;
$$('[data-soon]').forEach((b) => b.addEventListener('click', () => {
  const t = $('.toast');
  t.textContent = b.dataset.soon;
  t.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('show'), 4000);
}));

$$('.thumbs button').forEach((b) => b.addEventListener('click', () => {
  const main = $('.main-shot img');
  main.src = b.dataset.src;
  main.alt = b.dataset.alt;
  $$('.thumbs button').forEach((x) => x.setAttribute('aria-pressed', x === b));
}));
