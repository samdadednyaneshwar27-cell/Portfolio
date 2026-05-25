// ── TYPEWRITER ──
const words = ['Web Developer', 'Frontend Developer', 'PHP Developer', 'Problem Solver'];
let wi = 0, ci = 0, deleting = false;
const tw = document.getElementById('typewriter');

function type() {
  const word = words[wi];
  tw.textContent = deleting ? word.slice(0, ci--) : word.slice(0, ci++);
  if (!deleting && ci > word.length)      { deleting = true; setTimeout(type, 1400); return; }
  if (deleting && ci < 0)                 { deleting = false; wi = (wi + 1) % words.length; }
  setTimeout(type, deleting ? 60 : 100);
}
type();

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── NAV SHRINK ON SCROLL ──
window.addEventListener('scroll', () => {
  const isMobile = window.innerWidth <= 768;
  document.querySelector('nav').style.padding =
    window.scrollY > 50 ? (isMobile ? '10px 20px' : '12px 60px') : (isMobile ? '14px 20px' : '18px 60px');
});

// ── MOBILE MENU ──
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-overlay');
  const btn = document.getElementById('hamburger');
  menu.classList.toggle('open');
  overlay.classList.toggle('open');
  btn.classList.toggle('open');
}

// ── DARK / LIGHT TOGGLE ──
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.querySelector('.theme-icon').textContent = isDark ? '🌙' : '☀️';
}

// ── CONTACT FORM ──
function sendMail(e) {
  e.preventDefault();
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();
  const body    = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;
  const url = `https://mail.google.com/mail/?view=cm&to=samdadednyaneshwar27@gmail.com&su=${encodeURIComponent(subject)}&body=${body}`;
  window.open(url, '_blank');
  const note = document.getElementById('form-note');
  note.style.color = 'var(--green)';
  note.textContent = '✓ Opening Gmail...';
  setTimeout(() => { note.textContent = ''; e.target.reset(); }, 4000);
}
