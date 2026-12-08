/* =========================================================================
   Connexa — motion.js
   Centralised GSAP + Lenis + ScrollTrigger setup.
   Loaded as ES module. GSAP + Lenis come from CDN globals.
   ========================================================================= */

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenisInstance = null;

export function initMotion() {
  if (reducedMotion) {
    console.info('[motion] reduced-motion active — skipping GSAP/Lenis setup');
    return;
  }
  if (!window.gsap || !window.ScrollTrigger || !window.Lenis) {
    console.warn('[motion] missing dependencies on window', {
      gsap: !!window.gsap, ScrollTrigger: !!window.ScrollTrigger, Lenis: !!window.Lenis,
    });
    return;
  }
  window.gsap.registerPlugin(window.ScrollTrigger);

  lenisInstance = new window.Lenis({
    duration: 1.2,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false,
  });

  lenisInstance.on('scroll', window.ScrollTrigger.update);

  window.gsap.ticker.add(time => lenisInstance.raf(time * 1000));
  window.gsap.ticker.lagSmoothing(0);

  attachButtonRipples();
  attachMagneticButtons();
}

function attachButtonRipples() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const r = document.createElement('span');
      r.className = 'ripple';
      r.style.width = r.style.height = `${size}px`;
      r.style.left = `${x}px`;
      r.style.top = `${y}px`;
      btn.appendChild(r);
      setTimeout(() => r.remove(), 650);
    });
  });
}

function attachMagneticButtons() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('[data-magnetic]').forEach(el => {
    const strength = 0.25;
    el.addEventListener('mousemove', e => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * strength;
      const y = (e.clientY - rect.top - rect.height / 2) * strength;
      el.style.transform = `translate(${x}px, ${y}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}

export function getLenis() { return lenisInstance; }

export function animateHeroEntry() {
  /* Hero entry is now handled by pure CSS keyframe animations in styles.css.
     This function is intentionally a no-op so it never overrides the CSS
     animation, but the export is kept so shared.js can call it safely. */
}

export function initStatCounters() {
  const items = document.querySelectorAll('.stat__num[data-count]');
  if (!items.length) return;
  if (reducedMotion || !window.gsap) {
    items.forEach(el => {
      el.textContent = el.dataset.count + (el.dataset.suffix || '');
    });
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const counter = { v: 0 };
      window.gsap.to(counter, {
        v: target,
        duration: 1.6,
        ease: 'power3.out',
        onUpdate: () => { el.textContent = Math.round(counter.v) + suffix; },
      });
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });
  items.forEach(el => obs.observe(el));
}

export function initAppCardGlow() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.app-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  });
}

export function initPrivacyMeter() {
  const meter = document.getElementById('privacyMeter');
  if (!meter) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.meter-row__fill').forEach(f => {
        f.style.width = (parseFloat(f.dataset.fill) * 100) + '%';
      });
      obs.unobserve(e.target);
    });
  }, { threshold: 0.35 });
  obs.observe(meter);
}

export function initAccordions() {
  document.querySelectorAll('.accordion__item').forEach(item => {
    const btn = item.querySelector('.accordion__btn');
    if (!btn) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
}

export function initFAQSearch() {
  const input = document.getElementById('faqSearch');
  if (!input) return;
  const items = document.querySelectorAll('.accordion__item');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = !q || text.includes(q) ? '' : 'none';
    });
  });
}

export function initReadingProgress() {
  const bar = document.querySelector('.reading-progress');
  if (!bar) return;
  const content = document.querySelector('.legal-content') || document.querySelector('main');
  if (!content) return;
  const update = () => {
    const rect = content.getBoundingClientRect();
    const total = content.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    bar.style.width = total > 0 ? `${(scrolled / total) * 100}%` : '0%';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function initTOCHighlight() {
  const links = document.querySelectorAll('.legal-toc a[href^="#"]');
  if (!links.length) return;
  const targets = new Map();
  links.forEach(a => {
    const id = a.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) targets.set(el, a);
  });
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.remove('is-active'));
      targets.get(e.target)?.classList.add('is-active');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  targets.forEach((_, el) => obs.observe(el));
}

export function initAppsPin() {
  const section = document.querySelector('.apps-pin');
  if (!section) return;
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(max-width: 680px)').matches) return;

  const track = section.querySelector('.apps-pin__track');
  const panels = track ? track.querySelectorAll('.apps-pin__panel') : [];
  if (!track || panels.length < 2) return;

  const distance = () => track.scrollWidth - window.innerWidth;

  window.gsap.to(track, {
    x: () => -distance(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => '+=' + distance(),
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  panels.forEach((panel, i) => {
    if (i === 0) return;
    const card = panel.querySelector('.apps-pin__card');
    if (!card) return;
    window.gsap.from(card, {
      opacity: 0,
      y: 40,
      scale: 0.96,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: panel,
        containerAnimation: window.ScrollTrigger.getAll().find(
          st => st.trigger === section && st.pin,
        ),
        start: 'left 70%',
        end: 'left 40%',
        scrub: false,
        toggleActions: 'play none none reverse',
      },
    });
  });
}

export function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const success = document.getElementById('contactSuccess');
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalLabel = submitBtn ? submitBtn.textContent : '';

  function showSuccess() {
    form.style.display = 'none';
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  /* If the user comes back from a redirect (FormSubmit fallback) with ?contact=ok */
  if (new URLSearchParams(window.location.search).get('contact') === 'ok') {
    showSuccess();
  }

  form.addEventListener('submit', async e => {
    /* Spam honeypot */
    const honey = form.querySelector('input[name="_honey"]');
    if (honey && honey.value) { e.preventDefault(); return; }

    if (!form.action || form.action.startsWith('mailto:')) return;

    e.preventDefault();
    const data = new FormData(form);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Wird gesendet…';
    }

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      showSuccess();
    } catch (err) {
      console.warn('[contact] fetch failed, falling back to native submit', err);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
      form.submit();
    }
  });
}
