  // sticky header
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ===== multi-page navigation =====
  function showPage(pageId) {
    document.querySelectorAll('#home-page, #about-page, #contact-page').forEach(el => {
      el.style.display = 'none';
    });
    const target = document.getElementById(pageId);
    if (target) {
      target.style.display = 'block';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = link.getAttribute('data-page');
      if (page === 'home') {
        showPage('home-page');
        const hash = link.getAttribute('href');
        if (hash && hash.startsWith('#')) {
          const targetEl = document.querySelector(hash);
          if (targetEl) {
            setTimeout(() => targetEl.scrollIntoView({ behavior: 'smooth' }), 300);
          }
        }
      } else if (page === 'contact') {
        showPage('contact-page');
      } else if (page === 'about') {
        showPage('about-page');
      }
    });
  });

  document.querySelectorAll('a[href="#contact-page"]').forEach(link => {
    link.addEventListener('click', (e) => { e.preventDefault(); showPage('contact-page'); });
  });
  document.querySelectorAll('a[href="#about-page"]').forEach(link => {
    link.addEventListener('click', (e) => { e.preventDefault(); showPage('about-page'); });
  });
  document.getElementById('brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    showPage('home-page');
  });

  showPage('home-page');

  // Hero slideshow
  const heroSlides = document.querySelectorAll('.hero-slideshow .slide');
  let heroIndex = 0;
  function changeHeroSlide() {
    heroSlides[heroIndex].classList.remove('active');
    heroIndex = (heroIndex + 1) % heroSlides.length;
    heroSlides[heroIndex].classList.add('active');
  }
  if (heroSlides.length > 1) {
    setInterval(changeHeroSlide, 5500);
  }