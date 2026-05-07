(() => {
  'use strict';

  // ---------- Sticky header shrink on scroll ----------
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 8) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Mobile menu ----------
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.addEventListener('click', () => {
    const open = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!open));
    hamburger.setAttribute('aria-label', open ? 'Otevřít menu' : 'Zavřít menu');
    mobileMenu.hidden = open;
  });
  mobileMenu.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.setAttribute('aria-label', 'Otevřít menu');
      mobileMenu.hidden = true;
    })
  );

  // ---------- Reveal on scroll ----------
  const reveal = (els) => els.forEach((el) => el.classList.add('reveal'));
  reveal(document.querySelectorAll('.section__head, .service-card, .why li, .gallery li, .about__text, .about__photo, .form-section__intro, .form, .contact__info, .contact__map'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  // ---------- Lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('img');
  const lightboxCap = lightbox.querySelector('figcaption');
  const lightboxClose = lightbox.querySelector('.lightbox__close');

  document.querySelectorAll('.gallery__item').forEach((btn) => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.src;
      lightboxImg.alt = btn.querySelector('img').alt;
      lightboxCap.textContent = btn.dataset.caption || '';
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
    });
  });
  const closeLightbox = () => {
    if (typeof lightbox.close === 'function') lightbox.close();
    else lightbox.removeAttribute('open');
    lightboxImg.src = '';
  };
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ---------- Form ----------
  const form = document.getElementById('poptavka-form');
  const status = form.querySelector('.form__status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.classList.remove('is-success', 'is-error');

    // Honeypot — if filled, silently "succeed" but ignore.
    if (form.elements.website.value.trim() !== '') {
      status.textContent = 'Děkujeme, ozveme se.';
      status.classList.add('is-success');
      form.reset();
      return;
    }

    if (!form.checkValidity()) {
      status.textContent = 'Zkontrolujte prosím vyplněné údaje — povinná pole jsou označená.';
      status.classList.add('is-error');
      form.reportValidity();
      return;
    }

    // PoC: no real backend. In ostré verzi: POST na /api/poptavka.
    const data = Object.fromEntries(new FormData(form).entries());
    console.info('[H-STAVEX poptávka — PoC payload]', data);

    status.textContent = 'Děkujeme! Poptávka odeslána, ozveme se do 48 hodin.';
    status.classList.add('is-success');
    form.reset();
  });

  // ---------- Year auto-update (footer) ----------
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
