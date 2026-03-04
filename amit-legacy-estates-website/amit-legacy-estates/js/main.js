/* =============================================
   AMIT LEGACY ESTATES — SHARED JS
   ============================================= */

/* ── NAV SCROLL BEHAVIOUR ── */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const update = () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
      nav.classList.remove('nav--transparent');
    } else {
      nav.classList.remove('nav--scrolled');
      nav.classList.add('nav--transparent');
    }
  };
  update();
  window.addEventListener('scroll', update, { passive: true });

  // Hamburger
  const ham = document.querySelector('.nav__hamburger');
  const mob = document.querySelector('.nav__mobile');
  if (ham && mob) {
    ham.addEventListener('click', () => {
      const open = ham.classList.toggle('open');
      if (open) mob.classList.add('open');
      else mob.classList.remove('open');
    });
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      ham.classList.remove('open');
      mob.classList.remove('open');
    }));
  }

  // Active link highlight
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
}

/* ── SCROLL REVEAL ── */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ── COUNTER ANIMATION ── */
function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const isDecimal = String(target).includes('.');
  const dur = 1800;
  const step = 16;
  const steps = dur / step;
  let current = 0;
  const inc = target / steps;
  const timer = setInterval(() => {
    current += inc;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
  }, step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting && !e.target.dataset.animated) {
        e.target.dataset.animated = '1';
        animateCount(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => io.observe(c));
}

/* ── MODAL ── */
function initModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  const overlay = modal.querySelector('.modal-overlay');
  const close   = modal.querySelector('.modal-close');

  window.openProjectModal = function(data) {
    modal.querySelector('.modal-title').textContent   = data.name;
    modal.querySelector('.modal-location').textContent = data.location;
    modal.querySelector('.modal-type').textContent    = data.type;
    modal.querySelector('.modal-price').textContent   = data.price;
    modal.querySelector('.modal-status').textContent  = data.status;
    modal.querySelector('.modal-desc').textContent    = data.desc;
    const hl = modal.querySelector('.modal-highlights');
    hl.innerHTML = (data.highlights || []).map(h => `<li>✓ ${h}</li>`).join('');
    modal.querySelector('.modal-wa').href = `https://wa.me/919999999999?text=I%20am%20interested%20in%20${encodeURIComponent(data.name)}`;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (overlay) overlay.addEventListener('click', closeModal);
  if (close)   close.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ── FORM SUBMIT ── */
function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      const orig = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Sent Successfully';
        btn.style.background = '#25D366';
        setTimeout(() => {
          btn.textContent = orig;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 3000);
      }, 1200);
    });
  });
}

/* ── PARALLAX HERO ── */
function initParallax() {
  const hero = document.querySelector('.hero__bg');
  if (!hero) return;
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        hero.style.transform = `translateY(${window.scrollY * 0.35}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── STAGGER ANIMATION FOR GRIDS ── */
function initStagger() {
  document.querySelectorAll('.stagger-grid').forEach(grid => {
    const items = grid.querySelectorAll('.reveal');
    items.forEach((item, i) => {
      item.style.transitionDelay = `${i * 0.1}s`;
    });
  });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initCounters();
  initModal();
  initForms();
  initParallax();
  initStagger();
});
