/* =========================================================================
   Connexa — shared.js
   Navbar + Footer injection, i18n, cookie banner, motion bootstrap
   ========================================================================= */

const I18N = {
  de: {
    'nav.home':'Start','nav.services':'Leistungen','nav.apps':'Unsere Apps','nav.about':'Über uns','nav.contact':'Kontakt',
    'hero.badge':'Schweizer Software-Studio',
    'hero.h1a':'Webseiten und Apps —','hero.h1b':'beide Disziplinen, ein Team.',
    'hero.desc':'Wir bauen professionelle Webseiten und native Mobile Apps — beides seit Jahren, beides auf Profi-Niveau. Du brauchst nur einen Ansprechpartner für dein gesamtes digitales Projekt.',
    'hero.disc.web.t':'Webseiten','hero.disc.web.d':'Landing Pages, Unternehmens-Sites, Online-Shops, Web-Apps','hero.disc.web.p':'ab CHF 150',
    'hero.disc.app.t':'Mobile Apps','hero.disc.app.d':'Native iOS- und Android-Apps mit Flutter — eine Codebase, zwei Plattformen','hero.disc.app.p':'ab CHF 300',
    'hero.cta1':'Projekt anfragen','hero.cta2':'Leistungen ansehen',
    'trust.1':'Sirnach, Schweiz','trust.2':'Festpreis möglich','trust.3':'Antwort innert 24 h',
    'svc.label':'Leistungen',
    'svc.sub':'Wir sind nicht entweder Web-Agentur oder App-Studio — wir sind beides. Brauchst du nur eine Webseite? Machen wir. Brauchst du eine App? Machen wir. Brauchst du beides aus einer Hand? Genau das ist unsere Stärke.',
    'svc.from':'ab',
    'svc.web.kicker':'Webentwicklung','svc.web.title':'Webseiten, die verkaufen.',
    'svc.web.lead':'Vom One-Pager bis zur mehrseitigen Unternehmens-Website — handgeschrieben, schnell und auf jedem Gerät einwandfrei.',
    'svc.web.l1':'Responsive Design für Mobile, Tablet & Desktop',
    'svc.web.l2':'Eigene Domain, SSL, schnelles Hosting in der Schweiz',
    'svc.web.l3':'SEO-Grundlagen und Performance-Optimierung inklusive',
    'svc.web.l4':'Optional mehrsprachig (DE / EN / FR / IT)',
    'svc.web.l5':'CMS, Kontaktformular, Newsletter — auf Wunsch',
    'svc.web.cta':'Web-Projekt anfragen',
    'svc.app.ribbon':'Spezialgebiet',
    'svc.app.kicker':'App-Entwicklung','svc.app.title':'Apps für iOS und Android.',
    'svc.app.lead':'Native Flutter-Apps für beide Plattformen aus einer Codebase. Vom Prototyp bis zum Store-Listing übernehmen wir alles.',
    'svc.app.l1':'iOS & Android aus einer Codebase (Flutter)',
    'svc.app.l2':'Eigenes Design oder bestehendes CI weitergeführt',
    'svc.app.l3':'Push-Notifications, Auth, Zahlungen — wo nötig',
    'svc.app.l4':'Publishing im App Store & Play Store',
    'svc.app.l5':'Wartung & Updates auf Wunsch im Abo',
    'svc.app.cta':'App-Projekt anfragen',
    'svc.foot':'Endpreis hängt von Umfang und Funktionen ab. Du bekommst nach dem ersten Gespräch eine transparente Offerte.',
    'proc.label':'So arbeiten wir',
    'proc.s1.t':'Briefing','proc.s1.d':'Du schreibst uns, was du brauchst — wir hören zu. In einem kostenlosen Erstgespräch klären wir Ziel, Umfang und Budget.',
    'proc.s2.t':'Offerte','proc.s2.d':'Du erhältst eine transparente Offerte mit Festpreis, Zeitplan und klaren Lieferpunkten — ohne Kleingedrucktes.',
    'proc.s3.t':'Umsetzung','proc.s3.d':'Wir bauen. Du siehst regelmässig Fortschritte und kannst Feedback geben, bevor irgendetwas final wird.',
    'proc.s4.t':'Launch & Support','proc.s4.d':'Go-live, Übergabe, Schulung. Auf Wunsch begleiten wir dich auch danach mit Wartung und Updates.',
    'ref.label':'Was wir gebaut haben',
    'ref.sub':'Drei eigene Produkte aus dem Hause Connexa — ein direkter Beleg, dass wir liefern, was wir versprechen.',
    'just100.tagline':'Qualität statt Quantität',
    'allmind.tagline':'KI für dein Denken',
    'krypta.tagline':'Ende-zu-Ende verschlüsselt',
    'ref.just100':'Social App mit Limit auf 100 Kontakte — für echte Verbindungen.',
    'ref.allmind':'Persönlicher KI-Assistent mit Zugang zu mehreren Sprachmodellen.',
    'ref.krypta':'Verschlüsselte Kommunikation mit Elliptic-Curve-Kryptografie.',
    'val.label':'Warum Connexa',
    'val.sub':'Wir sind ein kleines Team in Sirnach. Das bedeutet: kurze Wege, klare Sprache, persönliche Verantwortung. Du redest immer direkt mit den Leuten, die auch bauen.',
    'val.v1.t':'Festpreis statt Stundenlotterie','val.v1.d':'Du weisst von Anfang an, was dich erwartet. Keine bösen Überraschungen am Monatsende.',
    'val.v2.t':'Hosting und Daten in der Schweiz','val.v2.d':'Auf Wunsch hosten wir Webseiten in Schweizer Rechenzentren — DSG- und DSGVO-konform.',
    'val.v3.t':'Code gehört dir','val.v3.d':'Nach dem Launch erhältst du den vollständigen Quellcode. Kein Vendor-Lock-in, keine Geiselhaft.',
    'ct.label':'Kontakt',
    'ct.sub':'Schreib uns ein paar Sätze über dein Vorhaben. Wir melden uns innert 24 Stunden mit einer ersten Einschätzung — kostenlos und unverbindlich.',
    'ct.email':'E-Mail','ct.addr':'Adresse','ct.hours':'Erreichbar','ct.hours.v':'Mo–Fr, 9–18 Uhr',
    'ct.f.name':'Dein Name','ct.f.mail':'E-Mail-Adresse','ct.f.company':'Unternehmen (optional)','ct.f.type':'Projekttyp','ct.f.budget':'Ungefähres Budget (optional)','ct.f.msg':'Worum geht es?',
    'ct.f.send':'Anfrage senden',
    'ct.f.note':'Mit dem Absenden stimmst du der Verarbeitung deiner Daten gemäss unserer Datenschutzerklärung zu.',
    'ct.ok.t':'Danke — wir haben deine Anfrage erhalten.',
    'ct.ok.d':'Wir melden uns innert 24 Stunden bei dir. Bei dringenden Anliegen erreichst du uns auch unter info@connexa-gmbh.ch.',
    'f.tag':'Schweizer Software-Studio. Webseiten und Apps, sauber gebaut.',
    'f.col1':'Unternehmen','f.col2':'Apps','f.col3':'Rechtliches',
    'f.home':'Start','f.apps':'Unsere Apps','f.about':'Über uns','f.contact':'Kontakt','f.support':'Support',
    'f.privacy':'Datenschutz','f.terms':'Nutzungsbedingungen','f.imprint':'Impressum','f.cookies':'Cookies',
    'f.copy':'© 2025 Connexa GmbH · Sirnach, Schweiz',
  },
  en: {
    'nav.home':'Home','nav.services':'Services','nav.apps':'Our Apps','nav.about':'About','nav.contact':'Contact',
    'hero.badge':'Swiss software studio',
    'hero.h1a':'Websites and apps —','hero.h1b':'two disciplines, one team.',
    'hero.desc':'We build professional websites and native mobile apps — both for years, both at a professional level. You only need one contact for your entire digital project.',
    'hero.disc.web.t':'Websites','hero.disc.web.d':'Landing pages, corporate sites, online shops, web apps','hero.disc.web.p':'from CHF 150',
    'hero.disc.app.t':'Mobile apps','hero.disc.app.d':'Native iOS and Android apps with Flutter — one codebase, two platforms','hero.disc.app.p':'from CHF 300',
    'hero.cta1':'Request a project','hero.cta2':'See services',
    'trust.1':'Sirnach, Switzerland','trust.2':'Fixed price possible','trust.3':'Reply within 24 h',
    'svc.label':'Services',
    'svc.sub':"We're not either a web agency or an app studio — we're both. Just need a website? We do that. Just need an app? We do that. Need both from a single team? That's exactly our strength.",
    'svc.from':'from',
    'svc.web.kicker':'Web development','svc.web.title':'Websites that sell.',
    'svc.web.lead':'From a one-pager to a multi-page corporate site — hand-written, fast, and flawless on every device.',
    'svc.web.l1':'Responsive design for mobile, tablet & desktop',
    'svc.web.l2':'Custom domain, SSL, fast hosting in Switzerland',
    'svc.web.l3':'SEO basics and performance tuning included',
    'svc.web.l4':'Optional multilingual (DE / EN / FR / IT)',
    'svc.web.l5':'CMS, contact form, newsletter — on request',
    'svc.web.cta':'Request a web project',
    'svc.app.ribbon':'Specialty',
    'svc.app.kicker':'App development','svc.app.title':'Apps for iOS and Android.',
    'svc.app.lead':'Native Flutter apps for both platforms from a single codebase. From prototype to store listing — we handle it all.',
    'svc.app.l1':'iOS & Android from one codebase (Flutter)',
    'svc.app.l2':'Custom design or your existing CI continued',
    'svc.app.l3':'Push notifications, auth, payments — where needed',
    'svc.app.l4':'Publishing to the App Store & Play Store',
    'svc.app.l5':'Maintenance & updates on subscription',
    'svc.app.cta':'Request an app project',
    'svc.foot':'Final price depends on scope and features. After our first call you receive a transparent quote.',
    'proc.label':'How we work',
    'proc.s1.t':'Briefing','proc.s1.d':'You tell us what you need — we listen. A free first call clarifies goal, scope and budget.',
    'proc.s2.t':'Quote','proc.s2.d':'You receive a transparent quote with a fixed price, timeline and clear deliverables — no fine print.',
    'proc.s3.t':'Build','proc.s3.d':'We build. You see progress regularly and give feedback before anything is final.',
    'proc.s4.t':'Launch & support','proc.s4.d':'Go-live, handover, training. On request we stay with you for maintenance and updates.',
    'ref.label':'What we have built',
    'ref.sub':'Three in-house products by Connexa — direct proof that we deliver what we promise.',
    'just100.tagline':'Quality over quantity',
    'allmind.tagline':'AI for your thinking',
    'krypta.tagline':'End-to-end encrypted',
    'ref.just100':'Social app capped at 100 contacts — for real connections.',
    'ref.allmind':'Personal AI assistant with access to several language models.',
    'ref.krypta':'Encrypted communication via elliptic-curve cryptography.',
    'val.label':'Why Connexa',
    'val.sub':"We're a small team in Sirnach. That means: short distances, clear language, personal accountability. You always talk directly to the people who build.",
    'val.v1.t':'Fixed price, not an hourly lottery','val.v1.d':'You know from day one what to expect. No nasty surprises at month end.',
    'val.v2.t':'Hosting and data in Switzerland','val.v2.d':'On request we host your site in Swiss data centres — DSG and GDPR compliant.',
    'val.v3.t':'The code is yours','val.v3.d':'After launch you receive the full source code. No vendor lock-in, no hostage situation.',
    'ct.label':'Contact',
    'ct.sub':'Write us a few lines about your project. We get back to you within 24 hours with a first assessment — free and non-binding.',
    'ct.email':'Email','ct.addr':'Address','ct.hours':'Reachable','ct.hours.v':'Mon–Fri, 9 am–6 pm',
    'ct.f.name':'Your name','ct.f.mail':'Email address','ct.f.company':'Company (optional)','ct.f.type':'Project type','ct.f.budget':'Approximate budget (optional)','ct.f.msg':'What is it about?',
    'ct.f.send':'Send request',
    'ct.f.note':'By submitting you agree to the processing of your data under our privacy policy.',
    'ct.ok.t':'Thanks — we received your request.',
    'ct.ok.d':'We will reply within 24 hours. For urgent matters reach us at info@connexa-gmbh.ch.',
    'f.tag':'Swiss software studio. Websites and apps, cleanly built.',
    'f.col1':'Company','f.col2':'Apps','f.col3':'Legal',
    'f.home':'Home','f.apps':'Our Apps','f.about':'About','f.contact':'Contact','f.support':'Support',
    'f.privacy':'Privacy Policy','f.terms':'Terms of Service','f.imprint':'Imprint','f.cookies':'Cookies',
    'f.copy':'© 2025 Connexa GmbH · Sirnach, Switzerland',
  },
};

window.__applyI18n = function(lang) {
  const dict = I18N[lang] || I18N.de;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.getAttribute('data-t');
    if (dict[key]) el.textContent = dict[key];
  });
};

const NAV_ITEMS = [
  { href: 'index.html',           key: 'nav.home',     label: 'Start' },
  { href: 'index.html#leistungen', key: 'nav.services', label: 'Leistungen' },
  { href: 'apps.html',            key: 'nav.apps',     label: 'Unsere Apps' },
  { href: 'about.html',           key: 'nav.about',    label: 'Über uns' },
  { href: 'index.html#kontakt',   key: 'nav.contact',  label: 'Kontakt' },
];

const FOOTER = {
  company: [
    { href: 'index.html', label: 'Start' },
    { href: 'about.html', label: 'Über uns' },
    { href: 'founders.html', label: 'Gründer' },
    { href: 'manifesto.html', label: 'Manifest' },
    { href: 'press.html', label: 'Presse' },
    { href: 'contact.html', label: 'Kontakt' },
  ],
  apps: [
    { href: 'apps.html', label: 'Übersicht' },
    { href: 'apps/just100.html', label: 'Just100' },
    { href: 'apps/allmind.html', label: 'AllMind AI' },
    { href: 'apps/krypta.html',  label: 'Krypta ECC' },
    { href: 'get-started.html', label: 'Loslegen' },
  ],
  support: [
    { href: 'support.html', label: 'Support' },
    { href: 'faq.html', label: 'FAQ' },
    { href: 'accessibility.html', label: 'Barrierefreiheit' },
    { href: 'data-request.html', label: 'Datenanfrage' },
  ],
  legal: [
    { href: 'privacy-policy.html', label: 'Datenschutz' },
    { href: 'terms-of-service.html', label: 'Nutzungsbedingungen' },
    { href: 'imprint.html', label: 'Impressum' },
    { href: 'cookie-policy.html', label: 'Cookies' },
    { href: 'community-guidelines.html', label: 'Community' },
  ],
};

function currentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path;
}

function renderNavbar() {
  if (document.querySelector('.navbar')) return;
  const active = currentPage();
  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.setAttribute('aria-label', 'Main navigation');
  nav.innerHTML = `
    <a class="navbar__brand" href="index.html">Connexa</a>
    <div class="navbar__right">
      <ul class="navbar__links" id="navLinks">
        ${NAV_ITEMS.map(item => `
          <li><a href="${item.href}"
                 class="${item.href === active ? 'is-active' : ''}"
                 data-t="${item.key}">${item.label}</a></li>
        `).join('')}
      </ul>
      <select class="navbar__lang" id="languageSelect" aria-label="Language">
        <option value="de">DE</option>
        <option value="en">EN</option>
      </select>
      <button class="navbar__toggle" id="mobileMenu"
              aria-label="Menu" aria-expanded="false" aria-controls="navLinks">
        <span></span><span></span><span></span>
      </button>
    </div>`;
  document.body.prepend(nav);
}

function renderFooter() {
  if (document.querySelector('.footer')) return;
  const f = document.createElement('footer');
  f.className = 'footer';
  f.innerHTML = `
    <div class="footer__inner">
      <div class="footer__grid">
        <div class="footer__col">
          <a class="footer__brand" href="index.html">Connexa</a>
          <p class="footer__tag" data-t="f.tag">
            Schweizer KI-Apps, die für Menschen arbeiten. Privatsphäre zuerst.
          </p>
        </div>
        <div class="footer__col">
          <div class="footer__heading">Unternehmen</div>
          <ul>${FOOTER.company.map(i => `<li><a href="${i.href}">${i.label}</a></li>`).join('')}</ul>
        </div>
        <div class="footer__col">
          <div class="footer__heading">Apps</div>
          <ul>${FOOTER.apps.map(i => `<li><a href="${i.href}">${i.label}</a></li>`).join('')}</ul>
        </div>
        <div class="footer__col">
          <div class="footer__heading">Support</div>
          <ul>${FOOTER.support.map(i => `<li><a href="${i.href}">${i.label}</a></li>`).join('')}</ul>
        </div>
        <div class="footer__col">
          <div class="footer__heading">Rechtliches</div>
          <ul>${FOOTER.legal.map(i => `<li><a href="${i.href}">${i.label}</a></li>`).join('')}</ul>
        </div>
      </div>
      <div class="footer__bottom">
        <p class="footer__copy" data-t="f.copy">© 2025 Connexa GmbH · Sirnach, Schweiz</p>
        <div class="footer__trust">
          <span class="badge">🇨🇭 <span data-t="trust.1">Swiss Made</span></span>
          <span class="badge">🔒 <span data-t="trust.2">DSGVO-konform</span></span>
          <span class="badge">📍 <span data-t="trust.3">Daten in der Schweiz</span></span>
        </div>
      </div>
    </div>`;
  document.body.appendChild(f);
}

function initNavbarScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenu');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    links.classList.toggle('is-open', !open);
    document.body.style.overflow = open ? '' : 'hidden';
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', 'false');
    links.classList.remove('is-open');
    document.body.style.overflow = '';
  }));
}

function initLanguage() {
  const sel = document.getElementById('languageSelect');
  if (!sel) return;
  const lang = localStorage.getItem('lang') || 'de';
  sel.value = lang;
  if (window.__applyI18n) window.__applyI18n(lang);
  sel.addEventListener('change', e => {
    const v = e.target.value;
    localStorage.setItem('lang', v);
    if (window.__applyI18n) window.__applyI18n(v);
  });
}

function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.u-reveal').forEach(el => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.u-reveal').forEach(el => obs.observe(el));
}

function init() {
  renderNavbar();
  renderFooter();
  initNavbarScroll();
  initMobileMenu();
  initLanguage();
  initReveal();
  initPageMotion();
}

function initPageMotion() {
  if (window.__connexaMotionBooted) return;
  window.__connexaMotionBooted = true;
  /* neural.js is now a self-initialising classic script loaded via <script>.
     motion.js is still optional and only used for GSAP-heavy sub-pages. */
  window.addEventListener('load', async () => {
    try {
      const m = await import('./motion.js');
      m.initMotion?.();
      if (document.querySelector('.hero__headline')) m.animateHeroEntry?.();
      m.initStatCounters?.();
      m.initAppCardGlow?.();
      m.initAppsPin?.();
      m.initPrivacyMeter?.();
      m.initAccordions?.();
      m.initFAQSearch?.();
      m.initReadingProgress?.();
      m.initTOCHighlight?.();
      m.initContactForm?.();
    } catch (err) {
      console.warn('motion.js unavailable', err);
      /* Minimal contact-form fallback so the home page form still works */
      const form = document.getElementById('contactForm');
      const success = document.getElementById('contactSuccess');
      if (form && !form.__bound) {
        form.__bound = true;
        form.addEventListener('submit', async e => {
          if (!form.action || form.action.startsWith('mailto:')) return;
          e.preventDefault();
          const btn = form.querySelector('button[type="submit"]');
          const orig = btn ? btn.textContent : '';
          if (btn) { btn.disabled = true; btn.textContent = 'Wird gesendet…'; }
          try {
            const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } });
            if (!res.ok) throw new Error(res.status);
            form.style.display = 'none';
            if (success) success.hidden = false;
          } catch (e2) {
            if (btn) { btn.disabled = false; btn.textContent = orig; }
            form.submit();
          }
        });
      }
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
