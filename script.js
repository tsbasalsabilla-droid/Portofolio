// ── CURSOR ──
const cur  = document.getElementById('cur');
const ring = document.getElementById('cur-ring');

document.addEventListener('mousemove', e => {
  cur.style.left  = e.clientX + 'px';
  cur.style.top   = e.clientY + 'px';
  ring.style.left = e.clientX + 'px';
  ring.style.top  = e.clientY + 'px';
}, { passive: true });

// ── NAVBAR BG ON SCROLL ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 40
    ? 'rgba(8,8,8,.92)'
    : 'transparent';
}, { passive: true });

// ── NAV ACTIVE STATE ──
const secs = document.querySelectorAll('section[id]');
const nls  = document.querySelectorAll('.nl');

window.addEventListener('scroll', () => {
  let current = '';
  secs.forEach(s => {
    if (window.scrollY >= s.offsetTop - 200) current = s.id;
  });
  nls.forEach(l => {
    l.style.color = l.getAttribute('href') === '#' + current
      ? '#a855f7'
      : '';
  });
}, { passive: true });