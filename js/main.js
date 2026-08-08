document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  const timeline = document.querySelector('.timeline');
  const runner = document.querySelector('.t-runner');
  const timelineItems = document.querySelectorAll('.t-item');

  function positionRunner() {
    const activeDot = document.querySelector('.t-item.active .t-dot');
    if (!activeDot || !runner || !timeline) return;
    const timelineTop = timeline.getBoundingClientRect().top;
    const dotTop = activeDot.getBoundingClientRect().top;
    const offset = dotTop - timelineTop;
    runner.style.transform = `translateY(${offset}px)`;
  }

  timelineItems.forEach((item) => {
    const header = item.querySelector('.t-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const alreadyActive = item.classList.contains('active');

      timelineItems.forEach((other) => {
        other.classList.remove('active');
        const otherHeader = other.querySelector('.t-header');
        if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
      });

      if (!alreadyActive) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }

      positionRunner();
      setTimeout(positionRunner, 420);
    });
  });

  if (timeline) {
    positionRunner();
    window.addEventListener('resize', positionRunner, { passive: true });
    setTimeout(positionRunner, 500);
  }

  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMobileMenu() : openMobileMenu();
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMobileMenu();
    }, { passive: true });
  }

  document.querySelectorAll('.t-logo img').forEach((img) => {
    img.addEventListener('error', () => {
      const wrap = img.closest('.t-logo');
      if (wrap) {
        wrap.classList.add('no-image');
        wrap.textContent = wrap.dataset.fallback || '';
      }
    });
  });

  const revealTargets = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealTargets.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('in'));
  }
});
