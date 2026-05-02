document.addEventListener('partialsLoaded', () => {
  /* Background canvas */
  (() => {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width;
    let height;
    let columns;
    let drops;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&<>/\\|[]{}';
    const fontSize = 13;

    function init() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(1);
    }

    function draw() {
      ctx.fillStyle = 'rgba(6, 10, 16, 0.05)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#00e5ff';
      ctx.font = `${fontSize}px Share Tech Mono, monospace`;

      for (let i = 0; i < columns; i += 1) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i] += 1;
      }
    }

    init();
    const matrixTimer = window.setInterval(draw, 55);
    window.addEventListener('resize', init);
    window.addEventListener('beforeunload', () => window.clearInterval(matrixTimer));
  })();

  /* Fade sections into view */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in-section').forEach((el) => observer.observe(el));

  /* Active navigation state */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveNav() {
    let current = '';

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', setActiveNav);
  setActiveNav();

  /* Close mobile menu after selecting a link */
  const navMenu = document.getElementById('navMenu');
  const navToggler = document.querySelector('.navbar-toggler');

  if (navMenu && navToggler && window.bootstrap) {
    const collapse = new bootstrap.Collapse(navMenu, { toggle: false });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('show')) {
          collapse.hide();
        }
      });
    });
  }
});
