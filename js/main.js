// =============================================
//  KAVINDU HESHAN – PORTFOLIO JS
// =============================================

// ---- TERMINAL ANIMATION ----
const terminalLines = [
  { type: 'cmd', text: '$ whoami' },
  { type: 'out', text: 'kavindu_heshan' },
  { type: 'cmd', text: '$ cat role.txt' },
  { type: 'out', text: 'Cybersecurity Undergraduate @ SLIIT' },
  { type: 'cmd', text: '$ cat skills.txt' },
  { type: 'out', text: 'SOC | XDR | ISO 27001 | PenTest | SIEM' },
  { type: 'cmd', text: '$ ls projects/' },
  { type: 'out', text: 'phishing-sim  ssl-hardening  cortex-xdr  usb-tool' },
  { type: 'cmd', text: '$ echo "Open to opportunities"' },
  { type: 'out', text: 'Open to opportunities' },
];

let lineIndex = 0;
let charIndex = 0;
let isTyping = false;
const terminalBody = document.getElementById('terminal-body');

function addCursor() {
  const existing = terminalBody.querySelector('.cursor');
  if (existing) existing.remove();
  const cursor = document.createElement('span');
  cursor.className = 'cursor';
  terminalBody.appendChild(cursor);
}

function typeLine() {
  if (lineIndex >= terminalLines.length) {
    addCursor();
    return;
  }

  const line = terminalLines[lineIndex];
  const el = document.createElement('div');
  el.className = line.type;
  terminalBody.appendChild(el);

  const cursor = terminalBody.querySelector('.cursor');
  if (cursor) cursor.remove();

  const speed = line.type === 'cmd' ? 55 : 20;

  function typeChar() {
    if (charIndex < line.text.length) {
      el.textContent += line.text[charIndex];
      charIndex++;
      setTimeout(typeChar, speed);
    } else {
      charIndex = 0;
      lineIndex++;
      const pause = line.type === 'cmd' ? 300 : 600;
      setTimeout(typeLine, pause);
    }
  }

  typeChar();
}

window.addEventListener('load', () => {
  setTimeout(typeLine, 800);
});


// ---- SCROLL REVEAL ----
const revealElements = document.querySelectorAll(
  '.skill-group, .project-card, .cert-card, .timeline-item, .about-card, .contact-item'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * i);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => observer.observe(el));


// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.padding = '0.8rem 4rem';
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.5)';
  } else {
    navbar.style.padding = '1.2rem 4rem';
    navbar.style.boxShadow = 'none';
  }
});


// ---- MOBILE HAMBURGER ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '100%';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'rgba(8,12,15,0.98)';
  navLinks.style.padding = '1.5rem 2rem';
  navLinks.style.borderBottom = '1px solid rgba(0,229,160,0.1)';
});


// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});
