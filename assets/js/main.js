document.addEventListener('DOMContentLoaded', () => {
  // Cursor glow spotlight
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    });
    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      glow.style.opacity = '1';
    });
  }

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('open');
    });
  }

  // Accessibility toggles
  const btnFont = document.getElementById('a11yFont');
  const btnContrast = document.getElementById('a11yContrast');
  if (btnFont) {
    btnFont.addEventListener('click', () => {
      document.body.classList.toggle('a11y-large');
    });
  }
  if (btnContrast) {
    btnContrast.addEventListener('click', () => {
      document.body.classList.toggle('a11y-contrast');
    });
  }

  // News category filters
  const filterButtons = document.querySelectorAll('.filter-btn');
  const newsCards = document.querySelectorAll('[data-category]');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      newsCards.forEach((card) => {
        if (target === 'all' || card.getAttribute('data-category') === target) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Back to top
  const toTop = document.getElementById('toTopBtn');
  if (toTop) {
    toTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});

// v4 News Card "Читать далее" auto-detection & toggle
document.addEventListener('DOMContentLoaded', () => {
  const initNewsCards = () => {
    document.querySelectorAll('.news-card').forEach((card) => {
      const desc = card.querySelector('.news-desc');
      const btn = card.querySelector('.news-read-more');
      if (!desc || !btn) return;
      // Show button only if description overflows the clamped box
      if (desc.scrollHeight > desc.clientHeight + 2) {
        btn.classList.remove('hidden');
      } else {
        btn.classList.add('hidden');
      }
      if (!btn.dataset.bound) {
        btn.dataset.bound = 'true';
        btn.addEventListener('click', () => {
          const isExpanded = desc.classList.toggle('expanded');
          btn.textContent = isExpanded ? 'Свернуть ↑' : 'Читать далее →';
        });
      }
    });
  };
  initNewsCards();
  window.addEventListener('resize', initNewsCards);
});
