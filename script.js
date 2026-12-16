/* ==========================================================================
   VIJÑANA 26 – DOOMSDAY | Interactive Engine
   Stack: Vanilla JavaScript + Three.js (CDN) + GSAP ScrollTrigger (CDN)
   Note: All event and gallery items below are configurable frontend data.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. CONFIGURABLE FEST DATA (Edit here to customise events & gallery)
     ------------------------------------------------------------------------ */
  const FEST_CONFIG = {
    // Placeholder countdown target: 45 days from initial load if fixed date is past
    countdownDaysOffset: 45,
    introEnabledByDefault: true
  };

  /**
   * Sample configurable event data (UI demonstration template only).
   * Replace dates, venues, rules, and poster paths with official 2026 details.
   */
  const EVENTS_DATA = [
    {
      id: 'breach-protocol',
      code: 'TECH // 01',
      title: 'BREACH PROTOCOL',
      category: 'technical',
      categoryLabel: 'TECHNICAL',
      poster: 'assets/images/posters/tech-breach.svg',
      shortDesc: 'High-pressure competitive coding and real-time bug neutralization inside corrupted system modules.',
      datePlaceholder: 'TBA — Day 01 (Placeholder)',
      venuePlaceholder: 'CS Programming Lab I (Placeholder)',
      format: 'Individual / Duo (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Solve algorithmic & debugging challenges within the time window.',
        'Placeholder guideline: Supported languages & compiler rules configurable by coordinators.',
        'Frontend UI demonstration only — no live submission or registration backend.'
      ]
    },
    {
      id: 'zero-day-cipher',
      code: 'TECH // 02',
      title: 'ZERO-DAY CIPHER',
      category: 'technical',
      categoryLabel: 'TECHNICAL',
      poster: 'assets/images/posters/tech-breach.svg',
      shortDesc: 'Decode multi-layered cryptographic transmissions and hidden payloads before the dimensional rift seals.',
      datePlaceholder: 'TBA — Day 01 (Placeholder)',
      venuePlaceholder: 'CS Seminar Hall (Placeholder)',
      format: 'Team of 2 (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Multi-stage cipher, logic, and terminal puzzle sequence.',
        'Placeholder guideline: Fastest verified decryption secures priority ranking.',
        'Edit rules & prize pool directly in script.js.'
      ]
    },
    {
      id: 'neural-singularity',
      code: 'WORKSHOP // 01',
      title: 'NEURAL SINGULARITY',
      category: 'workshops',
      categoryLabel: 'WORKSHOPS',
      poster: 'assets/images/posters/workshop-core.jpg',
      shortDesc: 'Hands-on applied AI & machine learning lab exploring modern neural architectures and rapid prototyping.',
      datePlaceholder: 'TBA — Day 01 (Placeholder)',
      venuePlaceholder: 'Main Auditorium / Lab (Placeholder)',
      format: 'Open Workshop (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Bring a laptop or use department lab workstations if assigned.',
        'Placeholder guideline: Participation certificate template configurable by organisers.',
        'Demo mode: registration button previews UI workflow.'
      ]
    },
    {
      id: 'shield-breaker',
      code: 'WORKSHOP // 02',
      title: 'SHIELD BREAKER',
      category: 'workshops',
      categoryLabel: 'WORKSHOPS',
      poster: 'assets/images/posters/workshop-core.jpg',
      shortDesc: 'Interactive cybersecurity & defensive architecture briefing covering threat modeling and system hardening.',
      datePlaceholder: 'TBA — Day 02 (Placeholder)',
      venuePlaceholder: 'CS Innovation Hub (Placeholder)',
      format: 'Guided Session (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Ethical security fundamentals and live defensive demonstrations.',
        'Placeholder guideline: Open to undergraduate & postgraduate tech enthusiasts.',
        'Replace placeholder metadata before publishing.'
      ]
    },
    {
      id: 'apex-doomsday',
      code: 'GAMING // 01',
      title: 'APEX DOOMSDAY',
      category: 'gaming',
      categoryLabel: 'GAMING',
      poster: 'assets/images/posters/gaming-arena.svg',
      shortDesc: 'Squad-based tactical arena showdown where reflexes, comms, and survival instincts decide who endures.',
      datePlaceholder: 'TBA — Day 02 (Placeholder)',
      venuePlaceholder: 'E-Arena Zone / Online (Placeholder)',
      format: 'Squad / Knockout (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Standard knockout bracket with coordinator-verified lobbies.',
        'Placeholder guideline: Players must follow fair-play rules and lobby check-in times.',
        'UI demonstration card — configure game title & bracket rules in script.js.'
      ]
    },
    {
      id: 'virtual-kickoff',
      code: 'GAMING // 02',
      title: 'VIRTUAL KICKOFF',
      category: 'gaming',
      categoryLabel: 'GAMING',
      poster: 'assets/images/posters/gaming-arena.svg',
      shortDesc: 'Precision e-football championship pitting solo tacticians against each other in sudden-death brackets.',
      datePlaceholder: 'TBA — Day 01 (Placeholder)',
      venuePlaceholder: 'Online / Campus Zone (Placeholder)',
      format: '1v1 Knockout (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Match duration and squad rating rules defined by gaming leads.',
        'Placeholder guideline: Disconnection policies apply per coordinator ruling.',
        'Frontend UI demonstration only.'
      ]
    },
    {
      id: 'shadow-frames',
      code: 'NON-TECH // 01',
      title: 'SHADOW FRAMES',
      category: 'non-technical',
      categoryLabel: 'NON-TECHNICAL',
      poster: 'assets/images/posters/nontech-prism.jpg',
      shortDesc: 'Spot photography challenge capturing raw atmosphere, symmetry, and storytelling on a surprise theme.',
      datePlaceholder: 'TBA — Day 01 (Placeholder)',
      venuePlaceholder: 'KBSGC Campus Grounds (Placeholder)',
      format: 'Individual (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Original unmanipulated captures submitted within deadline.',
        'Placeholder guideline: Theme disclosed at briefing checkpoint.',
        'Configurable in EVENTS_DATA inside script.js.'
      ]
    },
    {
      id: 'omega-trial',
      code: 'NON-TECH // 02',
      title: 'THE OMEGA TRIAL',
      category: 'non-technical',
      categoryLabel: 'NON-TECHNICAL',
      poster: 'assets/images/posters/nontech-prism.jpg',
      shortDesc: 'Campus-wide treasure & logic quest blending cryptic clues, speed, and team coordination.',
      datePlaceholder: 'TBA — Day 02 (Placeholder)',
      venuePlaceholder: 'Main Campus Quad (Placeholder)',
      format: 'Team of 4 (Sample)',
      status: 'Sample Template Event',
      rules: [
        'Placeholder guideline: Teams must clear each checkpoint sequentially.',
        'Placeholder guideline: External assistance or tampering disqualifies the squad.',
        'Frontend UI demonstration only.'
      ]
    }
  ];

  /**
   * Gallery items strictly reserved for genuine organiser-supplied photographs.
   * Swap `src` with real WebP/JPG paths inside assets/images/gallery/ when ready.
   */
  const GALLERY_DATA = [
    {
      id: 'gal-2024-1',
      year: '2024',
      slot: 'VIJÑANA 2024 // SLOT 01',
      title: 'Opening Ceremony & Stage Moments',
      subtitle: 'Organiser photo placeholder — supply authentic 2024 image',
      src: 'assets/images/gallery/placeholder-2024-01.svg'
    },
    {
      id: 'gal-2024-2',
      year: '2024',
      slot: 'VIJÑANA 2024 // SLOT 02',
      title: 'Flutter Workshop & Coding Arena',
      subtitle: 'Organiser photo placeholder — supply authentic 2024 image',
      src: 'assets/images/gallery/placeholder-2024-02.svg'
    },
    {
      id: 'gal-2024-3',
      year: '2024',
      slot: 'VIJÑANA 2024 // SLOT 03',
      title: 'Decryption Challenge & Campus Vibes',
      subtitle: 'Organiser photo placeholder — supply authentic 2024 image',
      src: 'assets/images/gallery/placeholder-2024-03.svg'
    },
    {
      id: 'gal-2025-1',
      year: '2025',
      slot: 'VIJÑANA 2025 // SLOT 01',
      title: 'ML & Cybersecurity Workshops',
      subtitle: 'Organiser photo placeholder — supply authentic 2025 image',
      src: 'assets/images/gallery/placeholder-2025-01.svg'
    },
    {
      id: 'gal-2025-2',
      year: '2025',
      slot: 'VIJÑANA 2025 // SLOT 02',
      title: 'Code Battle & Code in the Dark',
      subtitle: 'Organiser photo placeholder — supply authentic 2025 image',
      src: 'assets/images/gallery/placeholder-2025-02.svg'
    },
    {
      id: 'gal-2025-3',
      year: '2025',
      slot: 'VIJÑANA 2025 // SLOT 03',
      title: 'Virtual Kickoff & Pixel Perfect',
      subtitle: 'Organiser photo placeholder — supply authentic 2025 image',
      src: 'assets/images/gallery/placeholder-2025-03.svg'
    },
    {
      id: 'gal-2025-4',
      year: '2025',
      slot: 'VIJÑANA 2025 // SLOT 04',
      title: 'Closing Moments & Student Crew',
      subtitle: 'Organiser photo placeholder — supply authentic 2025 image',
      src: 'assets/images/gallery/placeholder-2025-04.svg'
    }
  ];

  /* ------------------------------------------------------------------------
     2. ENVIRONMENT & PREFERENCE CHECKS
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCompactDevice = window.matchMedia('(max-width: 768px)').matches || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

  /* ------------------------------------------------------------------------
     3. CINEMATIC INTRO SEQUENCE
     ------------------------------------------------------------------------ */
  const introEl = document.getElementById('intro-sequence');
  const introMsg = document.getElementById('intro-system-msg');
  const introLockup = document.getElementById('intro-title-lockup');
  const introFill = document.getElementById('intro-progress-fill');
  const introSkipBtn = document.getElementById('intro-skip-btn');
  const replayIntroBtn = document.getElementById('replay-intro-btn');

  let introTimers = [];

  function clearIntroTimers() {
    introTimers.forEach((id) => clearTimeout(id));
    introTimers = [];
  }

  function finishIntro() {
    clearIntroTimers();
    if (!introEl) return;
    introEl.classList.add('is-hidden');
    introEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('intro-locked');
  }

  function playIntroSequence() {
    if (!introEl) return;
    if (prefersReducedMotion || !FEST_CONFIG.introEnabledByDefault) {
      finishIntro();
      return;
    }

    clearIntroTimers();
    document.body.classList.add('intro-locked');
    introEl.classList.remove('is-hidden', 'is-distorting');
    introEl.setAttribute('aria-hidden', 'false');
    introMsg.classList.remove('fade-out');
    introLockup.classList.remove('is-visible');
    introFill.style.width = '10%';

    introTimers.push(setTimeout(() => {
      introFill.style.width = '40%';
      introEl.classList.add('is-distorting');
    }, 950));

    introTimers.push(setTimeout(() => {
      introMsg.classList.add('fade-out');
      introLockup.classList.add('is-visible');
      introEl.classList.remove('is-distorting');
      introFill.style.width = '78%';
    }, 1350));

    introTimers.push(setTimeout(() => {
      introFill.style.width = '100%';
    }, 2600));

    introTimers.push(setTimeout(() => {
      finishIntro();
    }, 3150));
  }

  if (introSkipBtn) {
    introSkipBtn.addEventListener('click', finishIntro);
  }
  if (replayIntroBtn) {
    replayIntroBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      playIntroSequence();
    });
  }

  /* ------------------------------------------------------------------------
     4. HEADER, NAVIGATION & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('site-header');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const railDots = document.querySelectorAll('.rail-dot');
  const sections = document.querySelectorAll('main section[id]');

  function openMobileDrawer() {
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
  }

  if (navToggle) navToggle.addEventListener('click', openMobileDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeMobileDrawer);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMobileDrawer));

  function handleScrollUI() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress.toFixed(2)}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 40);
    }

    // Highlight active section in top nav & side rail
    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 180;
      if (scrollY >= top) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((el) => {
      el.classList.toggle('active', el.dataset.section === currentId);
    });
    railDots.forEach((el) => {
      el.classList.toggle('active', el.dataset.section === currentId);
    });
  }

  window.addEventListener('scroll', handleScrollUI, { passive: true });
  handleScrollUI();

  /* ------------------------------------------------------------------------
     5. HERO PARALLAX, SUBTLE GLITCH & COUNTDOWN PLACEHOLDER
     ------------------------------------------------------------------------ */
  const heroStage = document.getElementById('hero-stage');
  const parallaxLayers = document.querySelectorAll('.hero-layer[data-depth]');
  const glitchTitle = document.querySelector('.glitch-text');

  if (heroStage && !prefersReducedMotion && !isCompactDevice) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafActive = true;

    window.addEventListener('pointermove', (e) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      targetX = normX;
      targetY = normY;
    }, { passive: true });

    const animateParallax = () => {
      if (!rafActive) return;
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || '0.2');
        const moveX = -currentX * depth * 36;
        const moveY = -currentY * depth * 22;
        layer.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0)`;
      });

      requestAnimationFrame(animateParallax);
    };

    requestAnimationFrame(animateParallax);
  }

  // Subtle periodic digital distortion on hero title
  if (glitchTitle && !prefersReducedMotion) {
    setInterval(() => {
      glitchTitle.classList.add('is-glitching');
      setTimeout(() => glitchTitle.classList.remove('is-glitching'), 360);
    }, 5500);
  }

  // Animated Countdown Placeholder
  function initCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-minutes');
    const secsEl = document.getElementById('cd-seconds');
    if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

    const targetDate = new Date(Date.now() + FEST_CONFIG.countdownDaysOffset * 86400 * 1000);

    const tick = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minsEl.textContent = String(mins).padStart(2, '0');
      secsEl.textContent = String(secs).padStart(2, '0');
    };

    tick();
    setInterval(tick, 1000);
  }
  initCountdown();

  /* ------------------------------------------------------------------------
     6. THREE.JS SUBTLE 3D PARTICLE & EMBER ENVIRONMENT
     ------------------------------------------------------------------------ */
  function initThreeParticles() {
    const canvas = document.getElementById('hero-three-canvas');
    if (!canvas || typeof THREE === 'undefined' || prefersReducedMotion) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 14;

    // Controlled particle budget for smooth performance
    const count = isCompactDevice ? 120 : 340;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    const palette = [
      new THREE.Color('#F02D32'),
      new THREE.Color('#B5121B'),
      new THREE.Color('#C6C6C6')
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
      speeds[i] = 0.006 + Math.random() * 0.018;

      const color = palette[Math.random() > 0.25 ? (Math.random() > 0.45 ? 0 : 1) : 2];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isCompactDevice ? 0.11 : 0.09,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let mouseX = 0;
    let mouseY = 0;
    if (!isCompactDevice) {
      window.addEventListener('pointermove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
      }, { passive: true });
    }

    let heroVisible = true;
    const heroEl = document.getElementById('home');
    if (heroEl && 'IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        heroVisible = entries[0].isIntersecting;
      }, { threshold: 0.02 });
      obs.observe(heroEl);
    }

    function animate() {
      requestAnimationFrame(animate);
      if (!heroVisible) return;

      const posAttr = geometry.getAttribute('position');
      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i) + speeds[i];
        if (y > 8) y = -8;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      points.rotation.y += (mouseX - points.rotation.y) * 0.02 + 0.0005;
      points.rotation.x += (-mouseY - points.rotation.x) * 0.02;
      renderer.render(scene, camera);
    }

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }, { passive: true });

    animate();
  }

  /* ------------------------------------------------------------------------
     7. EVENTS RENDERING, FILTERING & MODAL INTERACTIONS
     ------------------------------------------------------------------------ */
  const eventsGrid = document.getElementById('events-grid');
  const eventFilterBtns = document.querySelectorAll('.filter-btn');
  const eventModal = document.getElementById('event-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDismissBtn = document.getElementById('modal-dismiss-btn');
  const modalRegisterBtn = document.getElementById('modal-register-btn');
  const modalDemoBanner = document.getElementById('modal-demo-banner');

  let lastFocusedTrigger = null;

  function renderEvents(filter = 'all') {
    if (!eventsGrid) return;
    const list = filter === 'all'
      ? EVENTS_DATA
      : EVENTS_DATA.filter((ev) => ev.category === filter);

    eventsGrid.innerHTML = '';

    list.forEach((ev) => {
      const card = document.createElement('article');
      card.className = 'event-card';
      card.innerHTML = `
        <div class="event-poster-wrap">
          <img src="${ev.poster}" alt="${ev.title} poster artwork" class="event-poster-img" loading="lazy" />
          <div class="event-poster-scrim" aria-hidden="true"></div>
          <span class="event-cat-tag">${ev.categoryLabel}</span>
          <span class="event-code-tag">${ev.code}</span>
        </div>
        <div class="event-card-body">
          <h3 class="event-name">${ev.title}</h3>
          <p class="event-desc">${ev.shortDesc}</p>
          <div class="event-meta-row">
            <span><strong>DATE:</strong> ${ev.datePlaceholder}</span>
            <span><strong>VENUE:</strong> ${ev.venuePlaceholder}</span>
          </div>
          <div class="event-card-actions">
            <button type="button" class="event-btn event-btn-details" data-action="details" data-id="${ev.id}">VIEW DETAILS</button>
            <button type="button" class="event-btn event-btn-register" data-action="register" data-id="${ev.id}">REGISTER NOW</button>
          </div>
        </div>
      `;
      eventsGrid.appendChild(card);
    });
  }

  function openEventModal(eventId, showRegisterNotice = false, triggerEl = null) {
    const ev = EVENTS_DATA.find((item) => item.id === eventId);
    if (!ev || !eventModal) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    document.getElementById('modal-event-img').src = ev.poster;
    document.getElementById('modal-event-img').alt = `${ev.title} poster`;
    document.getElementById('modal-event-category').textContent = ev.categoryLabel;
    document.getElementById('modal-event-code').textContent = `${ev.code} // CONFIGURABLE DOSSIER`;
    document.getElementById('modal-event-title').textContent = ev.title;
    document.getElementById('modal-event-desc').textContent = ev.shortDesc;
    document.getElementById('modal-event-date').textContent = ev.datePlaceholder;
    document.getElementById('modal-event-venue').textContent = ev.venuePlaceholder;
    document.getElementById('modal-event-format').textContent = ev.format;
    document.getElementById('modal-event-status').textContent = ev.status;

    const rulesEl = document.getElementById('modal-event-rules');
    rulesEl.innerHTML = ev.rules.map((rule) => `<li>${rule}</li>`).join('');

    modalDemoBanner.hidden = !showRegisterNotice;
    eventModal.hidden = false;
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function closeEventModal() {
    if (!eventModal || eventModal.hidden) return;
    eventModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  eventFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      eventFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderEvents(btn.dataset.filter);
    });
  });

  if (eventsGrid) {
    eventsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const isRegister = btn.dataset.action === 'register';
      openEventModal(btn.dataset.id, isRegister, btn);
    });
  }

  if (modalRegisterBtn) {
    modalRegisterBtn.addEventListener('click', () => {
      modalDemoBanner.hidden = false;
      showToast('UI Demo Only — configure external registration form URL in script.js.');
    });
  }
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeEventModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeEventModal);
  if (eventModal) {
    eventModal.addEventListener('click', (e) => {
      if (e.target === eventModal) closeEventModal();
    });
  }

  renderEvents('all');

  /* ------------------------------------------------------------------------
     8. LEGACY TIMELINE & EXPANDABLE ARCHIVE DOSSIERS
     ------------------------------------------------------------------------ */
  const timelineNodes = document.querySelectorAll('.timeline-node');
  const timelineBeam = document.getElementById('timeline-beam');
  const legacyChapters = document.querySelectorAll('.legacy-chapter');
  const expandBtns = document.querySelectorAll('.expand-chapter-btn');

  const beamProgressMap = { '2024': '33%', '2025': '66%', '2026': '100%' };

  timelineNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const year = node.dataset.chapter;
      timelineNodes.forEach((n) => n.classList.toggle('active', n === node));
      if (timelineBeam) timelineBeam.style.width = beamProgressMap[year] || '33%';

      legacyChapters.forEach((chap) => {
        const match = chap.dataset.year === year;
        chap.classList.toggle('active', match);
        if (match) {
          chap.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
      });
    });
  });

  expandBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
      btn.querySelector('.plus-icon').textContent = isExpanded ? '+' : '−';
    });
  });

  /* ------------------------------------------------------------------------
     9. MASONRY GALLERY & FULL-SCREEN LIGHTBOX
     ------------------------------------------------------------------------ */
  const masonryEl = document.getElementById('masonry-gallery');
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxMeta = document.getElementById('lightbox-meta');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');

  let activeLightboxList = [...GALLERY_DATA];
  let activeLightboxIndex = 0;

  function renderGallery(yearFilter = 'all') {
    if (!masonryEl) return;
    const list = yearFilter === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.year === yearFilter);

    masonryEl.innerHTML = '';
    list.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'masonry-item';
      btn.dataset.index = String(idx);
      btn.innerHTML = `
        <img src="${item.src}" alt="${item.title} (${item.year})" loading="lazy" />
        <div class="masonry-overlay">
          <span class="mono-tag">${item.slot}</span>
          <span class="masonry-title">${item.title}</span>
          <span class="masonry-sub">${item.subtitle}</span>
        </div>
      `;
      btn.addEventListener('click', () => openLightbox(list, idx, btn));
      masonryEl.appendChild(btn);
    });
  }

  function updateLightboxView() {
    const item = activeLightboxList[activeLightboxIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxMeta.textContent = item.slot;
    lightboxTitle.textContent = `${item.title} — ${item.subtitle}`;
  }

  function openLightbox(list, index, triggerEl = null) {
    if (!lightbox || !list.length) return;
    lastFocusedTrigger = triggerEl || document.activeElement;
    activeLightboxList = list;
    activeLightboxIndex = index;
    updateLightboxView();
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
    lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function stepLightbox(delta) {
    if (!activeLightboxList.length) return;
    activeLightboxIndex = (activeLightboxIndex + delta + activeLightboxList.length) % activeLightboxList.length;
    updateLightboxView();
  }

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderGallery(btn.dataset.year);
    });
  });

  // Connect Legacy chapter photo cards to the same full-screen Lightbox
  document.querySelectorAll('.legacy-photo-card').forEach((card) => {
    card.addEventListener('click', () => {
      const year = card.dataset.lightboxYear;
      const idx = parseInt(card.dataset.lightboxIndex || '0', 10);
      const yearList = GALLERY_DATA.filter((item) => item.year === year);
      openLightbox(yearList, Math.min(idx, yearList.length - 1), card);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => stepLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => stepLightbox(1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  renderGallery('all');

  /* ------------------------------------------------------------------------
     10. GLOBAL KEYBOARD CONTROLS & PLACEHOLDER TOASTS
     ------------------------------------------------------------------------ */
  const toastBanner = document.getElementById('toast-banner');
  let toastTimer = null;

  function showToast(message) {
    if (!toastBanner) return;
    clearTimeout(toastTimer);
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    toastTimer = setTimeout(() => {
      toastBanner.hidden = true;
    }, 3400);
  }

  document.querySelectorAll('[data-placeholder-link]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(el.getAttribute('data-placeholder-link'));
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (introEl && !introEl.classList.contains('is-hidden')) finishIntro();
      if (mobileDrawer && mobileDrawer.classList.contains('is-open')) closeMobileDrawer();
      closeEventModal();
      closeLightbox();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  /* ------------------------------------------------------------------------
     11. GSAP SCROLLTRIGGER ANIMATIONS
     ------------------------------------------------------------------------ */
  function initScrollAnimations() {
    if (prefersReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.gs-hero-reveal', {
      y: 26,
      opacity: 0,
      duration: 0.9,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    });

    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true
        }
      });
    });

    gsap.utils.toArray('.reveal-left').forEach((el) => {
      gsap.from(el, {
        x: -36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true
        }
      });
    });

    gsap.utils.toArray('.reveal-right').forEach((el) => {
      gsap.from(el, {
        x: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. INITIALISE ON DOM READY
     ------------------------------------------------------------------------ */
  window.addEventListener('DOMContentLoaded', () => {
    playIntroSequence();
    initThreeParticles();
    initScrollAnimations();
  });
})();
