document.addEventListener('DOMContentLoaded', () => {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const navLinks = document.querySelectorAll('.mobile-menu a, .nav-links a');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu) {
        mobileMenu.classList.remove('open');
      }
    });
  });

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (href === 'index.html' && currentPath === '')) {
      link.classList.add('active');
    }
  });

  if (window.lucide) {
    window.lucide.createIcons();
  }

  const counterElements = document.querySelectorAll('[data-count]');
  if (counterElements.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const duration = 1500;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const value = Math.floor(progress * target);
            el.textContent = value.toLocaleString();
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    counterElements.forEach(el => observer.observe(el));
  }

  const nominateForm = document.querySelector('[data-form="nominate"]');
  if (nominateForm) {
    const successState = document.querySelector('[data-nominate-success]');
    nominateForm.addEventListener('submit', (event) => {
      event.preventDefault();
      nominateForm.classList.add('hidden');
      if (successState) {
        successState.classList.remove('hidden');
      }
      setTimeout(() => {
        nominateForm.reset();
        nominateForm.classList.remove('hidden');
        if (successState) {
          successState.classList.add('hidden');
        }
      }, 5000);
    });
  }

  const contactForm = document.querySelector('[data-form="contact"]');
  if (contactForm) {
    const contactSuccess = document.querySelector('[data-contact-success]');
    const submitButton = contactForm.querySelector('button[type="submit"]');

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.dataset.originalText = submitButton.innerHTML;
        submitButton.innerHTML = 'Sending...';
      }

      setTimeout(() => {
        contactForm.classList.add('hidden');
        if (contactSuccess) {
          contactSuccess.classList.remove('hidden');
        }
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = submitButton.dataset.originalText;
        }
        contactForm.reset();
        setTimeout(() => {
          contactForm.classList.remove('hidden');
          if (contactSuccess) {
            contactSuccess.classList.add('hidden');
          }
        }, 5000);
      }, 800);
    });
  }
});
