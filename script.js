// Modo captura sin animaciones (?noanim)
const noAnim = new URLSearchParams(window.location.search).has('noanim');
if (noAnim) {
  document.documentElement.classList.add('no-anim');
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

// Navegación: fondo al hacer scroll + menú móvil
const nav = document.getElementById('nav');
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}));

// Aparición suave al hacer scroll
if (!noAnim && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

// Carga diferida de imágenes (salvo en modo captura)
document.querySelectorAll('img.zoom').forEach(img => {
  if (!noAnim) img.loading = 'lazy';
});

// Año dinámico en footer
document.getElementById('year').textContent = new Date().getFullYear();
