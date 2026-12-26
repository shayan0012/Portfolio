/* ============================================================
   Muhammad Shayan Aamir — Portfolio Interactive Logic
   Zero dependencies · Accessible · Respects prefers-reduced-motion
   ============================================================ */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------------------------------------
  // 1. Dynamic Year
  // ------------------------------------------------------------
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ------------------------------------------------------------
  // 2. Theme Toggle (Light Warm Ivory <-> Dark Obsidian Forest)
  // ------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('msa-theme', theme);
    } catch (e) {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#12110E' : '#1F513B');
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      showToast(next === 'dark' ? 'Obsidian Forest theme enabled' : 'Warm Ivory theme enabled');
    });
  }

  // ------------------------------------------------------------
  // 3. Mobile Navigation Drawer
  // ------------------------------------------------------------
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  function closeMobileNav() {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', closeMobileNav);
    });
  }

  // ------------------------------------------------------------
  // 4. Sticky Header, Scroll Progress & Active Section Spy
  // ------------------------------------------------------------
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));

  function onScroll() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('scrolled', scrollY > 18);

    if (scrollProgress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
      scrollProgress.style.width = `${pct.toFixed(2)}%`;
    }

    const spyPoint = scrollY + 140;
    let activeId = sections[0]?.id || 'home';
    for (const sec of sections) {
      if (sec.offsetTop <= spyPoint) activeId = sec.id;
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === activeId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------------------
  // 5. Subtle Hero Role Typing Effect
  // ------------------------------------------------------------
  const typedEl = document.getElementById('typedRole');
  const roles = [
    'BS Artificial Intelligence Student',
    'C++ & Python Programmer',
    'Machine Learning Learner',
    'Open to Internships & Projects',
  ];

  if (typedEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function tickRole() {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tickRole, 2200);
          return;
        }
        setTimeout(tickRole, 52);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tickRole, 280);
          return;
        }
        setTimeout(tickRole, 28);
      }
    }

    setTimeout(tickRole, 2400);
  }

  // ------------------------------------------------------------
  // 6. Subtle Neural Node Canvas (Emerald & Brushed Brass — ZERO BLUE)
  // ------------------------------------------------------------
  const canvas = document.getElementById('heroCanvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;

    function getCanvasColors() {
      const styles = getComputedStyle(root);
      return {
        node: styles.getPropertyValue('--canvas-node').trim() || 'rgba(31, 81, 59, 0.24)',
        line: styles.getPropertyValue('--canvas-line').trim() || 'rgba(181, 131, 71, 0.18)',
      };
    }

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(44, Math.max(18, Math.floor((width * height) / 28000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 2 + 1.2,
      }));
    }

    function drawCanvas() {
      const colors = getCanvasColors();
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = colors.line;
            ctx.globalAlpha = 1 - dist / 145;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = colors.node;
        ctx.fill();
      }

      rafId = requestAnimationFrame(drawCanvas);
    }

    resizeCanvas();
    drawCanvas();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 160);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        drawCanvas();
      }
    });
  }

  // ------------------------------------------------------------
  // 7. Scroll Reveal & Animated Progress Meters
  // ------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  const meterEls = document.querySelectorAll('.progress-fill, .skill-meter span');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => revealObs.observe(el));

    const meterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target.getAttribute('data-width');
            if (target) entry.target.style.width = target;
            meterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    meterEls.forEach((el) => meterObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
    meterEls.forEach((el) => {
      const target = el.getAttribute('data-width');
      if (target) el.style.width = target;
    });
  }

  // ------------------------------------------------------------
  // 8. Cursor Spotlight on Cards (Desktop Pointer Only)
  // ------------------------------------------------------------
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  // ------------------------------------------------------------
  // 9. Focus Area Filtering
  // ------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const focusCards = document.querySelectorAll('.focus-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });

      focusCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // ------------------------------------------------------------
  // 10. Focus Area Detail Modal
  // ------------------------------------------------------------
  const focusDetails = {
    library: {
      eyebrow: 'Project · C++ / File I/O',
      title: 'Library Management System',
      summary:
        'A menu-driven C++ console application built around a Book struct and Library class to manage book inventory cleanly with persistent local storage in library_inventory.txt.',
      highlights: [
        'Add Book: captures Book ID, title, author, and quantity into a dynamic std::vector<Book> inventory.',
        'Search Book: supports lookup by numeric Book ID or exact book title with clear status feedback.',
        'Display All Books: lists the full catalog of available books in a readable console format.',
        'Automatic Persistence: loads inventory on startup via std::ifstream and saves updates via std::ofstream.',
      ],
      tags: ['C++', 'OOP', 'std::vector', 'File Handling', 'Console App'],
      repoUrl: 'https://github.com/shayan0012/library-management',
    },
    banking: {
      eyebrow: 'Project · C++ / OOP',
      title: 'Banking Management System',
      summary:
        'A structured C++ management application focused on core banking operations—organizing customer accounts, balance tracking, and transaction workflows through a clean menu-driven interface.',
      highlights: [
        'Account Records: structured representation for customer details, account numbers, and balances.',
        'Deposits & Withdrawals: validated transaction flows preventing invalid amounts or overdraws.',
        'Balance Inquiry & Display: quick account lookup and formatted summary reporting.',
        'Designed with modular functions and OOP principles for maintainability and clarity.',
      ],
      tags: ['C++', 'OOP', 'Account Management', 'Input Validation'],
    },
    ml: {
      eyebrow: 'AI & Data · In Progress',
      title: 'Machine Learning Foundations',
      summary:
        'As a 5th-semester BS Artificial Intelligence student, I am systematically building the mathematical intuition and Python fluency required for practical machine learning.',
      highlights: [
        'Understanding supervised and unsupervised learning paradigms and evaluation trade-offs.',
        'Connecting core computer science fundamentals to model design and data workflows.',
        'Preparing for hands-on internships and collaborative student AI projects.',
      ],
      tags: ['Python', 'Machine Learning', 'BS-AI Curriculum', 'Sir Syed CASE'],
    },
    dsa: {
      eyebrow: 'Programming · Core Track',
      title: 'Data Structures & Problem Solving',
      summary:
        'Strong software engineering begins with choosing the right data structure and reasoning clearly about performance and edge cases.',
      highlights: [
        'Implementing structured logic and algorithmic solutions in C++.',
        'Applying analytical decomposition to solve multi-step programming challenges.',
        'Building reliable foundations for competitive problem solving and AI systems.',
      ],
      tags: ['C++ Programming', 'Data Structures', 'Analytical Thinking'],
    },
    python: {
      eyebrow: 'Programming · Active',
      title: 'Python Scripting & Prototyping',
      summary:
        'Python serves as my primary bridge between algorithmic concepts and rapid experimentation across artificial intelligence coursework.',
      highlights: [
        'Writing clean, readable, and modular scripts to test ideas efficiently.',
        'Adapting quickly to new libraries and modern developer workflows.',
        'Ready to contribute Python support on research or internship projects.',
      ],
      tags: ['Python', 'Rapid Prototyping', 'Clean Code'],
    },
    office: {
      eyebrow: 'Productivity · Ready',
      title: 'Structured Reporting & Presentations',
      summary:
        'Clear technical communication ensures good engineering work is understood by both technical peers and decision makers.',
      highlights: [
        'Microsoft Word for organized documentation and academic reports.',
        'Microsoft Excel for structured data tables, tracking, and formulas.',
        'Microsoft PowerPoint for clean, persuasive technical presentations.',
      ],
      tags: ['Microsoft Word', 'Excel', 'PowerPoint', 'Communication'],
    },
  };

  const detailModal = document.getElementById('detailModal');
  const detailModalContent = document.getElementById('detailModalContent');
  const cvModal = document.getElementById('cvModal');
  let lastFocusedEl = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    const closeBtn = modalEl.querySelector('[data-close-modal]');
    if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus();
  }

  function closeAllModals() {
    [detailModal, cvModal].forEach((m) => {
      if (m) m.hidden = true;
    });
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-detail');
      const data = focusDetails[key];
      if (!data || !detailModalContent) return;

      const repoBtn = data.repoUrl
        ? `<a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Source on GitHub</a>`
        : '';

      detailModalContent.innerHTML = `
        <span class="eyebrow">${data.eyebrow}</span>
        <h2 id="detailModalTitle" style="font-size: 1.75rem; margin-bottom: 12px;">${data.title}</h2>
        <p class="body-text">${data.summary}</p>
        <ul class="modal-detail-list">
          ${data.highlights.map((h) => `<li>${h}</li>`).join('')}
        </ul>
        <div class="tag-row" style="margin-top: 18px;">
          ${data.tags.map((t) => `<span>${t}</span>`).join('')}
        </div>
        <div style="margin-top: 24px; display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="#contact" class="btn btn-primary btn-sm" id="modalContactCta">Discuss This Work</a>
          ${repoBtn}
          <button type="button" class="btn btn-outline btn-sm" data-close-modal>Close</button>
        </div>
      `;

      detailModalContent.querySelectorAll('[data-close-modal]').forEach((el) => {
        el.addEventListener('click', closeAllModals);
      });
      const cta = detailModalContent.querySelector('#modalContactCta');
      if (cta) cta.addEventListener('click', closeAllModals);

      openModal(detailModal);
    });
  });

  // Open CV Modal triggers
  document.querySelectorAll('[data-open-cv]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(cvModal));
  });

  // Print CV button
  const printCvBtn = document.getElementById('printCvBtn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => window.print());
  }

  // Close modal buttons & backdrop
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeAllModals);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileNav();
    }
  });

  // ------------------------------------------------------------
  // 11. Copy to Clipboard & Toast Notifications
  // ------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-copy-label') || 'Value';
      try {
        await navigator.clipboard.writeText(value);
      } catch (e) {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      const original = btn.textContent;
      btn.textContent = 'Copied';
      showToast(`${label} copied to clipboard`);
      setTimeout(() => {
        btn.textContent = original;
      }, 1600);
    });
  });

  // ------------------------------------------------------------
  // 12. Contact Form Validation & Pre-Filled Email Composer
  // ------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formHint = document.getElementById('formHint');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = contactForm.querySelector('#senderName');
      const emailInput = contactForm.querySelector('#senderEmail');
      const subjectInput = contactForm.querySelector('#senderSubject');
      const messageInput = contactForm.querySelector('#senderMessage');

      const fields = [nameInput, emailInput, subjectInput, messageInput];
      let valid = true;

      fields.forEach((field) => {
        const isEmpty = !field.value.trim();
        const isBadEmail =
          field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
        const invalid = isEmpty || isBadEmail;
        field.classList.toggle('invalid', invalid);
        if (invalid) valid = false;
      });

      if (!valid) {
        if (formHint) formHint.textContent = 'Please complete all fields with a valid email address.';
        showToast('Please check the highlighted fields');
        return;
      }

      const subject = encodeURIComponent(subjectInput.value.trim());
      const body = encodeURIComponent(
        `Hi Muhammad Shayan Aamir,\n\n${messageInput.value.trim()}\n\nBest regards,\n${nameInput.value.trim()}\n${emailInput.value.trim()}`
      );

      window.location.href = `mailto:mshayanaamir06@gmail.com?subject=${subject}&body=${body}`;
      if (formHint) formHint.textContent = 'Draft opened in your email client. Thank you for reaching out!';
      showToast('Opening your email draft...');
      contactForm.reset();
    });

    contactForm.querySelectorAll('input, textarea').forEach((field) => {
      field.addEventListener('input', () => field.classList.remove('invalid'));
    });
  }
})();
