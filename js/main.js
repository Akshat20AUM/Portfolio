document.addEventListener('DOMContentLoaded', () => {
  // Work page filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const target = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        if (target === 'all' || card.getAttribute('data-category') === target) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Floating Project Modal on Click
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalMeta = document.getElementById('modalMeta');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalStack = document.getElementById('modalStack');
  const modalLinks = document.getElementById('modalLinks');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.project-card.interactive').forEach(card => {
    card.addEventListener('click', () => {
      if (!modal) return;
      modalImage.src = card.dataset.image || '';
      modalImage.alt = card.dataset.title || 'Project screenshot';
      modalMeta.textContent = card.dataset.meta || '';
      modalTitle.textContent = card.dataset.title || '';
      modalDescription.textContent = card.dataset.description || '';

      modalStack.innerHTML = '';
      if (card.dataset.stack) {
        card.dataset.stack.split(',').forEach(tech => {
          const span = document.createElement('span');
          span.className = 'tag';
          span.textContent = tech.trim();
          modalStack.appendChild(span);
        });
      }

      modalLinks.innerHTML = '';
      if (card.dataset.github) {
        const gh = document.createElement('a');
        gh.href = card.dataset.github;
        gh.target = '_blank';
        gh.rel = 'noopener';
        gh.className = 'btn-primary';
        gh.textContent = 'View on GitHub ↗';
        modalLinks.appendChild(gh);
      }
      if (card.dataset.live) {
        const live = document.createElement('a');
        live.href = card.dataset.live;
        live.target = '_blank';
        live.rel = 'noopener';
        live.className = 'btn-outline';
        live.textContent = 'Live Demo ↗';
        modalLinks.appendChild(live);
      }

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Copy-to-Clipboard Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');

  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(emailText.textContent.trim());
        copyBtn.textContent = 'Copied!';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2000);
      } catch {
        copyBtn.textContent = 'Failed';
      }
    });
  }

  // Contact Form via Web3Forms
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      if (formStatus) formStatus.textContent = '';

      try {
        const formData = new FormData(contactForm);
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();

        if (data.success) {
          formStatus.textContent = 'Message sent! Thanks for reaching out — I’ll get back to you soon.';
          contactForm.reset();
        } else {
          formStatus.textContent = 'Something went wrong. Please email me directly at akshatraut458@gmail.com.';
        }
      } catch {
        formStatus.textContent = 'Network error. Please email me directly at akshatraut458@gmail.com.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send message →';
        }
      }
    });
  }
});