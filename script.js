(() => {
  const root = document.documentElement;
  root.classList.add('js-enabled');

  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const fadeElements = Array.from(document.querySelectorAll('.fade-in'));

  // Mobile navigation toggle
  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navMenu.classList.toggle('open', isOpen);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isCurrentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isCurrentlyOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // Sticky navbar elevation + active link highlight
  function updateScrollState() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 12);
    }

    const scrollMarker = window.scrollY + 140;
    let currentSectionId = '';

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    if (atBottom && sections.length > 0) {
      currentSectionId = sections[sections.length - 1].id;
    } else {
      sections.forEach((section) => {
        if (section.offsetTop <= scrollMarker) {
          currentSectionId = section.id;
        }
      });
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      link.classList.toggle('active', targetId === currentSectionId);
    });
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // Scroll fade-in animations
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    fadeElements.forEach((el) => observer.observe(el));
  } else {
    fadeElements.forEach((el) => el.classList.add('is-visible'));
  }

  // Direct Email & WhatsApp Contact Form
  const contactForm = document.getElementById('contact-form');
  const senderNameInput = document.getElementById('sender-name');
  const senderEmailInput = document.getElementById('sender-email');
  const senderMessageInput = document.getElementById('sender-message');
  const emailSendBtn = document.getElementById('email-send-btn');
  const whatsappSendBtn = document.getElementById('whatsapp-send-btn');
  const formStatus = document.getElementById('form-status');

  const OWNER_EMAIL = 'iswaryamanikandhan@gmail.com';
  const OWNER_WHATSAPP = '917904441688';

  function setStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.remove('is-success', 'is-error');
    if (type) {
      formStatus.classList.add(type);
    }
  }

  function validateFormValues() {
    const name = senderNameInput ? senderNameInput.value.trim() : '';
    const email = senderEmailInput ? senderEmailInput.value.trim() : '';
    const message = senderMessageInput ? senderMessageInput.value.trim() : '';

    if (!name || !email || !message) {
      setStatus('Please fill in your name, email, and message.', 'is-error');
      return null;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setStatus('Please enter a valid email address.', 'is-error');
      return null;
    }

    return { name, email, message };
  }

  if (contactForm && emailSendBtn) {
    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const values = validateFormValues();
      if (!values) return;

      const labelSpan = emailSendBtn.querySelector('span');
      const originalLabel = labelSpan ? labelSpan.textContent : 'Send Direct Email';
      emailSendBtn.disabled = true;
      if (labelSpan) labelSpan.textContent = 'Sending...';
      setStatus('Sending your message...', '');

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name,
            email: values.email,
            message: values.message,
            _subject: `Portfolio Contact from ${values.name}`,
            _captcha: 'false',
          }),
        });

        const result = await response.json().catch(() => ({}));
        if (!response.ok || result.success === 'false' || result.success === false) {
          throw new Error(result.message || 'Direct email service unavailable');
        }

        setStatus('Message sent directly to Iswarya! Thank you for reaching out.', 'is-success');
        contactForm.reset();
      } catch {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${values.name}`);
        const body = encodeURIComponent(
          `Name: ${values.name}\nEmail: ${values.email}\n\nMessage:\n${values.message}`
        );
        window.location.href = `mailto:${OWNER_EMAIL}?subject=${subject}&body=${body}`;
        setStatus('Opening your email app to complete sending the message.', 'is-success');
      } finally {
        emailSendBtn.disabled = false;
        if (labelSpan) labelSpan.textContent = originalLabel;
      }
    });
  }

  if (whatsappSendBtn) {
    whatsappSendBtn.addEventListener('click', () => {
      const name = senderNameInput ? senderNameInput.value.trim() : '';
      const email = senderEmailInput ? senderEmailInput.value.trim() : '';
      const message = senderMessageInput ? senderMessageInput.value.trim() : '';

      let text = 'Hi Iswarya, I saw your portfolio and would like to connect.';
      if (name || email || message) {
        const parts = ['Hi Iswarya,'];
        if (name) parts.push(`Name: ${name}`);
        if (email) parts.push(`Email: ${email}`);
        if (message) parts.push(`Message: ${message}`);
        text = parts.join('\n');
      }

      const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setStatus('Opening WhatsApp with your message...', 'is-success');
    });
  }
})();
