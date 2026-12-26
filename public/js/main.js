/* ============================================================
   Abdul Basit Ali — Main Interactive Logic
   Pure Vanilla JavaScript (No frameworks)
   ============================================================ */

/**
 * CONTACT FORM CONFIGURATION (FormSubmit.co — free, no API key needed)
 * -------------------------------------------------------------------
 * To enable live email delivery from the static form:
 *   1. Change `enabled` to `true` below.
 *   2. Submit the form once from your live site and click the
 *      verification link FormSubmit sends to your inbox.
 *
 * Until `enabled` is set to `true`, the form honestly informs visitors
 * and offers a pre-filled `mailto:` button so no message is silently lost.
 */
const CONTACT_CONFIG = {
  enabled: false,
  recipientEmail: 'basit12345ali678@gmail.com',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/basit12345ali678@gmail.com',
};

const PROJECTS_DATA = [
  {
    kicker: 'Project 01 · E-Commerce Website Practice',
    category: 'Watch Store Website',
    title: 'Time Zone – Watch Store Website',
    description:
      'A full-page watch e-commerce homepage practice project showing structured product sections, promotional spotlights and store navigation.',
    tech: 'Not specified (website practice screenshot)',
    screenshot: './assets/aistudio/Assignment_no.12_bf81b94d.jpg',
    screenshotAlt:
      'Full-page screenshot of Time Zone watch store e-commerce website showing hero, New Arrivals, gallery, Popular Items, Watch of Choice sections, service bar and footer',
    features: [
      'Top navigation bar (Home, Shop, About, Latest, Blog, Pages, Contact) with search, account and cart icons',
      'Hero section ("Select Your New Perfect Style") paired with watch graphic',
      'New Arrivals 3-column collection (Copper Chronograph, Heritage Chronograph, Rose Mesh Classic)',
      'Multi-image editorial watch gallery grid',
      'Popular Items 6-watch catalog grid with prices and View More Products button',
      'Two alternating "Watch of Choice" spotlight sections',
      'Red service highlights bar (Free Shipping Method, Secure Payment System, 30-Day Returns)',
      'Multi-column footer with Quick Links, New Products and Support columns',
    ],
    note:
      'This is a real practice website screenshot. Source code has not been uploaded to GitHub yet, so no external repository or live demo link is displayed.',
  },
  {
    kicker: 'Project 02 · Landing Page Practice',
    category: 'Course / Marketing Landing Page',
    title: 'Creative Landing Page',
    description:
      'A teal-and-orange marketing and course landing page practice project using bold organic shapes, circular photography and structured call-to-action sections.',
    tech: 'Not specified (website practice screenshot)',
    screenshot: './assets/aistudio/Assignment_no.10_2e5097fa.png',
    screenshotAlt:
      'Full-page screenshot of Creative Landing Page with teal and orange curved hero, feature cards, pricing card, newsletter banner and contact form',
    features: [
      'Clean top navigation bar (Home, Landing, About, Gallery, Contact)',
      'Teal and orange curved hero section ("Works for you, even when you aren\'t working")',
      'Marketing and Flexibility feature cards arranged with circular photography',
      'Course pricing section ("After Completing Our Courses" · For Team · $120 Per Month)',
      'Orange newsletter signup banner with email input and submit button',
      'Contact form section (Email, Name, Address, Message) paired with circular portrait',
    ],
    note:
      'This is a real practice website screenshot. Source code has not been uploaded to GitHub yet, so no external repository or live demo link is displayed.',
  },
  {
    kicker: 'Project 03 · Interior Website Practice',
    category: 'Home Interior / Furniture Website',
    title: 'Home Decor Website',
    description:
      'A minimalist home interior and furniture website practice layout built around neutral earth tones, calm whitespace and editorial interior photography.',
    tech: 'Not specified (website practice screenshot)',
    screenshot: './assets/aistudio/Assignment__1__bcd0519f.png',
    screenshotAlt:
      'Full-page screenshot of Home Decor furniture and interior website showing hero banner, About Us section, highlights row, split section, social gallery and footer',
    features: [
      'Minimal centered navigation bar (Home, About, Contact)',
      'Full-width wood-slat and armchair home interior hero banner',
      'Centered "About Us" story section',
      'Three-column highlights band (Sustainable Future, Delivery, Guarantee)',
      '"Turn your house into a Home" split layout with muted purple panel and circular room image',
      'Two-column "Have any problems?" informational band',
      '"Our Social" 4-photo interior gallery and footer',
    ],
    note:
      'This is a real practice website screenshot. Source code has not been uploaded to GitHub yet, so no external repository or live demo link is displayed.',
  },
  {
    kicker: 'Project 04 · Practice Project',
    category: 'Web Development Practice',
    title: 'Student Portal',
    description:
      'A student management practice project built as part of my hands-on web development learning journey.',
    tech: 'Not specified (practice project)',
    screenshot: '',
    features: [],
    note:
      'No screenshot has been added for this practice project yet, and its repository has not been published to GitHub.',
  },
  {
    kicker: 'Project 05 · Practice Project',
    category: 'Web Development Practice',
    title: 'Teacher Dashboard',
    description:
      'A dashboard interface for teacher-related management, created as a practice exercise.',
    tech: 'Not specified (practice project)',
    screenshot: '',
    features: [],
    note:
      'No screenshot has been added for this practice project yet, and its repository has not been published to GitHub.',
  },
  {
    kicker: 'Project 06 · Practice API',
    category: 'Backend API Practice',
    title: 'User Management API',
    description:
      'A practice API project using Node.js and Express.js, created while learning server-side routing and backend concepts.',
    tech: 'Node.js · Express.js',
    screenshot: '',
    features: [],
    note:
      'This is a backend practice project built while learning Node.js and Express.js. Its repository has not been published to GitHub yet.',
  },
  {
    kicker: 'Project 07 · API Practice',
    category: 'JavaScript API Practice',
    title: 'JSONPlaceholder Users & Posts Application',
    description:
      'A JavaScript practice project that fetches user information and related posts from an external API.',
    tech: 'JavaScript · External API (JSONPlaceholder)',
    screenshot: '',
    features: [],
    note:
      'This is a JavaScript practice project using the public JSONPlaceholder API. Its repository has not been published to GitHub yet.',
  },
];

document.addEventListener('DOMContentLoaded', () => {
  /* ----------------------------------------------------------
     1. Dynamic Copyright Year
     ---------------------------------------------------------- */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ----------------------------------------------------------
     2. Sticky Header Scrolled State & Active Nav Highlighting
     ---------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const mobileNavLinks = Array.from(document.querySelectorAll('.mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 32);
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  function setActiveNav(id) {
    [...navLinks, ...mobileNavLinks].forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${id}`);
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );
    sections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ----------------------------------------------------------
     3. Mobile Navigation Hamburger Drawer
     ---------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('is-open');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation menu');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  }

  function toggleMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    const willOpen = !mobileMenu.classList.contains('is-open');
    hamburger.classList.toggle('is-open', willOpen);
    hamburger.setAttribute('aria-expanded', String(willOpen));
    hamburger.setAttribute('aria-label', willOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.classList.toggle('is-open', willOpen);
    mobileMenu.setAttribute('aria-hidden', String(!willOpen));
    document.body.classList.toggle('menu-open', willOpen);
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closeProjectModal();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMobileMenu();
  });

  /* ----------------------------------------------------------
     4. Smooth Back-to-Top Button
     ---------------------------------------------------------- */
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------
     5. Technical Skills Category Filter
     ---------------------------------------------------------- */
  const filterButtons = Array.from(document.querySelectorAll('[data-skill-filter]'));
  const skillCards = Array.from(document.querySelectorAll('#skills-grid .skill-card'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.skillFilter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* ----------------------------------------------------------
     6. Project Details Modal (Keyboard & Click Accessible)
     ---------------------------------------------------------- */
  const projectDetailBtns = Array.from(document.querySelectorAll('[data-open-project]'));
  const modal = document.getElementById('project-modal');
  const modalDialog = document.getElementById('modal-dialog');
  const modalClose = document.getElementById('modal-close');
  const modalPreviewCol = document.getElementById('modal-preview-col');
  const modalScreenshotViewport = document.getElementById('modal-screenshot-viewport');
  const modalScreenshotImg = document.getElementById('modal-screenshot-img');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeaturesBlock = document.getElementById('modal-features-block');
  const modalFeaturesList = document.getElementById('modal-features-list');
  const modalCategory = document.getElementById('modal-category');
  const modalTech = document.getElementById('modal-tech');
  const modalNote = document.getElementById('modal-note');
  const viewModeBtns = Array.from(document.querySelectorAll('[data-view-mode]'));
  let lastFocusedTrigger = null;

  function setScreenshotViewMode(mode) {
    if (!modalScreenshotViewport) return;
    const isFit = mode === 'fit';
    modalScreenshotViewport.classList.toggle('is-fit', isFit);
    modalScreenshotViewport.scrollTop = 0;
    viewModeBtns.forEach((btn) => {
      const active = btn.dataset.viewMode === mode;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  viewModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setScreenshotViewMode(btn.dataset.viewMode || 'scroll');
    });
  });

  function openProjectModal(index, triggerEl) {
    const data = PROJECTS_DATA[index];
    if (!data || !modal) return;
    lastFocusedTrigger = triggerEl || null;

    if (modalKicker) modalKicker.textContent = data.kicker;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.description;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalTech) modalTech.textContent = data.tech;
    if (modalNote) modalNote.textContent = data.note;

    const hasScreenshot = Boolean(data.screenshot);
    if (modalDialog) modalDialog.classList.toggle('is-wide', hasScreenshot);
    if (modalPreviewCol) modalPreviewCol.hidden = !hasScreenshot;
    if (hasScreenshot && modalScreenshotImg) {
      modalScreenshotImg.src = data.screenshot;
      modalScreenshotImg.alt = data.screenshotAlt || data.title;
      setScreenshotViewMode('scroll');
    } else if (modalScreenshotImg) {
      modalScreenshotImg.src = '';
      modalScreenshotImg.alt = '';
    }

    if (modalFeaturesBlock && modalFeaturesList) {
      modalFeaturesList.textContent = '';
      if (data.features && data.features.length > 0) {
        data.features.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          modalFeaturesList.appendChild(li);
        });
        modalFeaturesBlock.hidden = false;
      } else {
        modalFeaturesBlock.hidden = true;
      }
    }

    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  projectDetailBtns.forEach((btn) => {
    const id = Number(btn.dataset.openProject);
    btn.addEventListener('click', () => openProjectModal(id, btn));
  });

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  /* ----------------------------------------------------------
     7. Copy Email Button
     ---------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = CONTACT_CONFIG.recipientEmail;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.setAttribute('readonly', '');
          temp.style.position = 'absolute';
          temp.style.left = '-9999px';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('copied');
        window.setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2200);
      } catch {
        copyBtn.textContent = 'Select email';
      }
    });
  }

  /* ----------------------------------------------------------
     8. Contact Form Validation & Honest Delivery Handling
     ---------------------------------------------------------- */
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const submitLabel = submitBtn ? submitBtn.querySelector('.btn-label') : null;
  const feedbackEl = document.getElementById('form-feedback');
  const mailtoFallbackLink = document.getElementById('mailto-fallback-link');

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('name-error'),
      validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('email-error'),
      validate: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('subject-error'),
      validate: (v) => (v.trim().length >= 3 ? '' : 'Please enter a short subject.'),
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('message-error'),
      validate: (v) =>
        v.trim().length >= 10 ? '' : 'Please enter a message of at least 10 characters.',
    },
  };

  function buildMailtoUrl() {
    const name = fields.name.input ? fields.name.input.value.trim() : '';
    const email = fields.email.input ? fields.email.input.value.trim() : '';
    const subject = fields.subject.input ? fields.subject.input.value.trim() : '';
    const message = fields.message.input ? fields.message.input.value.trim() : '';

    const fullSubject = subject || 'Portfolio Inquiry';
    const bodyLines = [];
    if (name) bodyLines.push(`Name: ${name}`);
    if (email) bodyLines.push(`Email: ${email}`);
    if (name || email) bodyLines.push('');
    if (message) bodyLines.push(message);

    const query =
      `subject=${encodeURIComponent(fullSubject)}` +
      `&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    return `mailto:${CONTACT_CONFIG.recipientEmail}?${query}`;
  }

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.input || !field.error) return true;
    const msg = field.validate(field.input.value);
    field.error.textContent = msg;
    field.input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }

  function showFeedback(type, parts) {
    if (!feedbackEl) return;
    feedbackEl.className = `form-feedback is-${type}`;
    feedbackEl.textContent = '';
    parts.forEach((part) => {
      if (typeof part === 'string') {
        feedbackEl.appendChild(document.createTextNode(part));
      } else if (part.code) {
        const code = document.createElement('code');
        code.textContent = part.code;
        feedbackEl.appendChild(code);
      } else if (part.href) {
        const a = document.createElement('a');
        a.href = part.href;
        a.textContent = part.text;
        feedbackEl.appendChild(a);
      }
    });
    feedbackEl.hidden = false;
  }

  function setLoading(loading) {
    if (!submitBtn) return;
    submitBtn.classList.toggle('is-loading', loading);
    submitBtn.disabled = loading;
    if (submitLabel) {
      submitLabel.textContent = loading ? 'Sending...' : 'Send Message';
    }
  }

  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    if (!input) return;
    input.addEventListener('blur', () => validateField(key));
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validateField(key);
      if (mailtoFallbackLink) {
        mailtoFallbackLink.setAttribute('href', buildMailtoUrl());
      }
    });
  });

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (feedbackEl) feedbackEl.hidden = true;

      const results = Object.keys(fields).map((k) => validateField(k));
      if (results.includes(false)) {
        const firstInvalid = Object.values(fields).find(
          (f) => f.input && f.input.getAttribute('aria-invalid') === 'true'
        );
        if (firstInvalid && firstInvalid.input) firstInvalid.input.focus();
        return;
      }

      const mailtoHref = buildMailtoUrl();

      // Honest check: do not fake success if external delivery isn't configured yet
      if (!CONTACT_CONFIG.enabled) {
        showFeedback('warning', [
          'Direct form email delivery is not configured yet (see ',
          { code: 'README.md' },
          ' to enable FormSubmit.co). Your message is validated and ready — ',
          { href: mailtoHref, text: 'click here to open it in your email app' },
          '.',
        ]);
        return;
      }

      setLoading(true);
      try {
        const response = await fetch(CONTACT_CONFIG.formSubmitEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: fields.name.input.value.trim(),
            email: fields.email.input.value.trim(),
            subject: fields.subject.input.value.trim(),
            message: fields.message.input.value.trim(),
            _subject: `Portfolio Contact: ${fields.subject.input.value.trim()}`,
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        if (result.success === false || result.success === 'false') {
          throw new Error(result.message || 'Delivery rejected');
        }

        showFeedback('success', [
          'Thank you — your message was sent successfully. I will get back to you soon.',
        ]);
        form.reset();
        Object.keys(fields).forEach((k) => {
          if (fields[k].input) fields[k].input.setAttribute('aria-invalid', 'false');
          if (fields[k].error) fields[k].error.textContent = '';
        });
      } catch {
        showFeedback('error', [
          'We could not send your message automatically right now. Please ',
          { href: mailtoHref, text: 'send it directly via your email app' },
          ` or email ${CONTACT_CONFIG.recipientEmail}.`,
        ]);
      } finally {
        setLoading(false);
      }
    });
  }
});
