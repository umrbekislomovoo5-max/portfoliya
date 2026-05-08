// Extracted JS from example portfolio.html
// LOADER
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
    initAll();
  }, 2000);
});

function initAll() {
  initCursor();
  initNav();
  initTyped();
  initParticles();
  initAOS();
  initGSAP();
  initMagnetic();
  initTilt();
  initCounters();
  initSkillBars();
  initCircleProgress();
  initMobileNav();
}

// CUSTOM CURSOR
function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button, .flip-card, .skill-tag, .contact-link, .social-link, .magnetic').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('clicking'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('clicking'));
}

// NAVBAR SCROLL
function initNav() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  });
}

// MOBILE NAV
function initMobileNav() {
  const toggle  = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  toggle.addEventListener('click', () => {
    const isOpen = toggle.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
}

function closeMobile() {
  document.getElementById('menuToggle').classList.remove('open');
  document.getElementById('mobileNav').classList.remove('open');
  document.body.style.overflow = '';
}

// TYPED TEXT
function initTyped() {
  const phrases = [
    'Junior Backend Developer',
    'API Builder',
    'Database Explorer',
    'Performance Optimizer',
    'Open Source Contributor'
  ];
  let pIdx = 0, cIdx = 0, deleting = false;
  const el = document.getElementById('typedText');

  function type() {
    const current = phrases[pIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++cIdx);
      if (cIdx === current.length) {
        deleting = true;
        setTimeout(type, 2000);
        return;
      }
    } else {
      el.textContent = current.slice(0, --cIdx);
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
      }
    }
    setTimeout(type, deleting ? 40 : 80);
  }
  type();
}

// PARTICLES
function initParticles() {
  const field = document.getElementById('particleField');
  if (!field) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const s = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${s}px; height:${s}px;
      top:${Math.random()*100}%;
      left:${Math.random()*100}%;
      --dur:${6+Math.random()*8}s;
      --del:${-Math.random()*10}s;
      --x1:0; --y1:0;
      --x2:${(Math.random()-0.5)*80}px;
      --y2:${(Math.random()-0.5)*80}px;
      background:${Math.random()>0.5?'var(--neon-blue)':'var(--neon-purple)'};
      box-shadow:0 0 6px ${Math.random()>0.5?'var(--neon-blue)':'var(--neon-purple)'};
      opacity:${0.3+Math.random()*0.6};
    `;
    field.appendChild(p);
  }
}

// AOS
function initAOS() {
  AOS.init({ duration: 950, easing: 'ease-out-cubic', once: true, offset: 100, delay: 0 });
}

// GSAP
function initGSAP() {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  const heroTimeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTimeline.from('.hero-tag', { opacity: 0, y: 18, duration: 0.7 })
    .from('.hero-name', { opacity: 0, y: 36, duration: 0.95, stagger: 0.08 }, '-=0.45')
    .from('.hero-role', { opacity: 0, y: 14, duration: 0.65 }, '-=0.55')
    .from('.hero-desc', { opacity: 0, y: 14, duration: 0.65 }, '-=0.45')
    .from('.hero-btns', { opacity: 0, y: 14, duration: 0.7 }, '-=0.4')
    .from('.scroll-indicator', { opacity: 0, y: 12, duration: 0.6 }, '-=0.35');

  gsap.to('.hero-content', {
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.9 },
    y: -22,
    opacity: 0.92
  });

  gsap.from('.stat-card', {
    scrollTrigger: { trigger: '#stats', start: 'top 82%' },
    opacity: 0,
    y: 36,
    scale: 0.98,
    stagger: 0.12,
    duration: 0.9,
    ease: 'power3.out'
  });

  gsap.from('.section-header', {
    scrollTrigger: { trigger: '.section-header', start: 'top 85%' },
    opacity: 0,
    y: 24,
    duration: 0.8,
    ease: 'power3.out'
  });

  gsap.from('.flip-card', {
    scrollTrigger: { trigger: '#portfolio', start: 'top 78%' },
    opacity: 0,
    y: 44,
    scale: 0.98,
    stagger: 0.14,
    duration: 0.95,
    ease: 'power3.out'
  });

  gsap.from('.about-left, .about-right', {
    scrollTrigger: { trigger: '#about', start: 'top 80%' },
    opacity: 0,
    y: 28,
    duration: 0.85,
    stagger: 0.12,
    ease: 'power3.out'
  });

  gsap.from('.circular-skills, .skill-tags-section, .skill-bars, .contact-info, .contact-form-wrap', {
    scrollTrigger: { trigger: '#skills, #contact', start: 'top 82%' },
    opacity: 0,
    y: 28,
    duration: 0.85,
    stagger: 0.1,
    ease: 'power3.out'
  });
}

// MAGNETIC BUTTONS
function initMagnetic() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r  = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.18}px, ${dy * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

// TILT CARDS
function initTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / (r.width / 2);
      const dy = (e.clientY - cy) / (r.height / 2);
      card.style.transform = `perspective(1000px) rotateX(${-dy * 3.2}deg) rotateY(${dx * 3.2}deg) translateY(-2px) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)'; });
  });
}

// COUNT UP
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = parseInt(el.dataset.count);
      const dur = 1800;
      const step = Math.max(1, Math.ceil(end / (dur / 16)));
      let cur = 0;
      const timer = setInterval(() => {
        cur = Math.min(cur + step, end);
        el.textContent = end >= 1000 ? '∞' : cur + '+';
        if (cur >= end) clearInterval(timer);
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.55 });

  document.querySelectorAll('.stat-num[data-count]').forEach(el => observer.observe(el));
}

// SKILL BARS
function initSkillBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.skill-bar-fill').forEach((bar, index) => {
        setTimeout(() => { bar.style.width = bar.dataset.w + '%'; }, index * 120);
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  const section = document.getElementById('skillBars'); if (section) observer.observe(section);
}

// CIRCLE PROGRESS
function initCircleProgress() {
  const circumference = 2 * Math.PI * 45; // r=45 → ~283
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.querySelectorAll('.circle-fill').forEach((circle, index) => {
        const pct = parseInt(circle.dataset.pct);
        const offset = circumference - (pct / 100) * circumference;
        setTimeout(() => { circle.style.strokeDashoffset = offset; }, index * 140);
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  const section = document.getElementById('circularSkills'); if (section) observer.observe(section);
}

// PARALLAX HERO
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = document.querySelector('.hero-content');
  const heroVisual = document.querySelector('.hero-visual');
  if (heroContent && scrollY < window.innerHeight) {
    heroContent.style.transform = `translateY(${scrollY * 0.14}px)`;
    heroContent.style.opacity = Math.max(0, 1 - (scrollY / window.innerHeight) * 1.05);
  }
  if (heroVisual && scrollY < window.innerHeight) {
    heroVisual.style.transform = `translateY(calc(-50% + ${scrollY * 0.06}px))`;
  }
});

// SMOOTH ANCHOR
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});
