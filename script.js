/* ==========================================================================
   Ajay Pulikkal (@ajaycarlos) — Paper Glider Flight & Standard Portfolio
   - Single modular PROJECTS array powers Cloud-Banners & Standard cards
   - Smooth TPP-to-FPP 3D Paper Glider camera transition on scroll
   - Aerial mountain valley, wind currents/updraft ribbons & ground contours
   - Stop-and-scroll gate pauses at each drifting cloud-banner
   ========================================================================== */

'use strict';

/**
 * ============================================================================
 * HOW TO ADD A NEW PROJECT (ONE BY ONE) WITHOUT BREAKING FLIGHT OR STOP MATH
 * ============================================================================
 * 1. Append a new object to the PROJECTS array below using this shape:
 *    {
 *      id: 'my-new-tool',              // Unique lowercase slug
 *      badge: 'M',                     // Single character or icon for banner badge
 *      title: 'My New Tool',           // Project title on cloud-banner & card
 *      kind: 'Web Tool',               // Short category label (e.g. Android App)
 *      year: '2026',                   // Year or timeframe string
 *      subtitle: 'Short 1-line role or tagline',
 *      summary: 'One or two concise sentences explaining what it does and why you built it.',
 *      highlights: [
 *        'Key technical detail or student learning highlight.',
 *        'Another crisp takeaway.'
 *      ],
 *      stack: ['HTML', 'CSS', 'JS'],   // 2-4 short chips
 *      ctaLabel: 'View Project',       // Button text on the cloud-banner
 *      links: [
 *        { label: 'Live Demo', href: 'https://example.com', external: true },
 *        { label: 'GitHub', href: 'https://github.com/ajaycarlos/repo', external: true }
 *      ]
 *    }
 *
 * 2. Save script.js. Everything updates automatically:
 *    - Flight distance, cloud-banner Z-spacing, stop indicator dots,
 *      "Stop X of N" text, and Standard mode project cards all recalculate.
 * ============================================================================
 */
const PROJECTS = [
  {
    id: 'jotpay',
    badge: 'J',
    logo: 'assets/logos/jotpay.png',
    visual: 'assets/logos/jotpay.png',
    visualType: 'logo',
    title: 'JotPay',
    kind: 'Android App',
    year: '2025-2026',
    subtitle: 'Local-First Android Expense Tracker',
    summary:
      'Privacy-focused, local-first Android expense tracker for daily expenses and income. No accounts, no ads, no trackers.',
    highlights: [
      '100% offline-first personal finance tracking with zero accounts, ads, or telemetry.',
      'Published on Google Play under com.ajaydev.jotpay.',
      'Designed for fast daily expense and income logging.'
    ],
    stack: ['Android', 'Kotlin', 'Local-First', 'Privacy'],
    ctaLabel: 'View Project',
    links: [
      {
        label: 'GitHub',
        icon: 'github',
        href: 'https://github.com/ajaycarlos/JotPay',
        external: true
      },
      {
        label: 'Google Play',
        icon: 'play',
        href: 'https://play.google.com/store/apps/details?id=com.ajaydev.jotpay&pcampaignid=web_share',
        external: true
      }
    ]
  },
  {
    id: 'smol',
    badge: 'S',
    logo: 'assets/logos/smol.png',
    visual: 'assets/logos/smol.png',
    visualType: 'logo',
    title: 'SMOL',
    kind: 'Desktop Utility',
    year: '2026',
    subtitle: 'Lightweight File Compression Utility',
    summary:
      'Lightweight, local-first desktop file-compression utility built with Python 3.8+, PyQt5, Pillow, Ghostscript, and pynput for Linux and Windows.',
    highlights: [
      'Local-first image and PDF compression powered by Pillow and Ghostscript.',
      'Clean PyQt5 desktop UI with fast keyboard-driven workflows via pynput.',
      'Cross-platform builds for Linux and Windows (published on Microsoft Store).'
    ],
    stack: ['Python 3.8+', 'PyQt5', 'Pillow', 'Ghostscript'],
    ctaLabel: 'View Project',
    links: [
      {
        label: 'GitHub',
        icon: 'github',
        href: 'https://github.com/ajaycarlos/smol',
        external: true
      },
      {
        label: 'Microsoft Store',
        icon: 'microsoft',
        href: 'https://apps.microsoft.com/detail/9nwq9l9xzc9q?ocid=webpdpshare',
        external: true
      }
    ]
  },
  {
    id: 'nethrlink',
    badge: 'N',
    logo: 'assets/logos/nethrlink.png',
    visual: 'assets/logos/nethrlink.png',
    visualType: 'logo',
    title: 'NethrLink',
    kind: 'Cross-Device Portal',
    year: '2026',
    subtitle: 'Unified PC & Android Cursor + Keyboard Workspace',
    summary:
      'Cross-device cursor and keyboard portal connecting PC (Linux/Windows) with Android devices over USB (ADB) and Wi-Fi.',
    highlights: [
      'Seamless cursor and keyboard sharing across Linux / Windows PCs and multiple Android devices.',
      'Works over USB (ADB) and wireless LAN via mDNS discovery + encrypted TCP/UDP.',
      'Engineered for low-latency continuous multi-device control.'
    ],
    stack: ['Linux / Windows', 'Android', 'ADB', 'mDNS / TCP-UDP'],
    ctaLabel: 'View Project',
    links: [
      {
        label: 'GitHub',
        icon: 'github',
        href: 'https://github.com/ajaycarlos/NethrLink',
        external: true
      }
    ]
  },
  {
    id: 'attentionspam',
    badge: 'A',
    logo: 'assets/logos/attentionspam.png',
    visual: 'assets/logos/attentionspam.png',
    visualType: 'logo',
    title: 'AttentionSpam',
    kind: 'Chrome Extension',
    year: '2026',
    subtitle: 'YouTube Live Chat Loop Automation',
    summary:
      'Chrome extension that loops repeated messages in YouTube Live Chat on long-press with smart anti-spam protection.',
    highlights: [
      'Long-press activation directly on YouTube Live Chat Send button.',
      'Built-in smart anti-spam pacing and protection.',
      'Lightweight browser extension with zero external dependencies.'
    ],
    stack: ['Chrome Extension', 'JavaScript', 'DOM Automation'],
    ctaLabel: 'View Project',
    links: [
      {
        label: 'GitHub',
        icon: 'github',
        href: 'https://github.com/ajaycarlos/AttentionSpam',
        external: true
      }
    ]
  },
  {
    id: 'cartoonotime',
    badge: 'C',
    visual: 'assets/screenshots/cartoonotime.png',
    visualType: 'screenshot',
    title: 'cartoonotime',
    kind: 'AI Video Pipeline',
    year: '2026',
    subtitle: 'Automated Long-Form to YouTube Shorts Pipeline',
    summary:
      'Automated pipeline using Gemini AI to slice long-form videos, add hooks and rapid captions, and schedule YouTube Shorts.',
    highlights: [
      'Uses Gemini AI to detect high-retention moments and slice long-form clips.',
      'Automatically overlays audio hooks and bakes stylized rapid captions.',
      'End-to-end automated scheduling and upload to YouTube Shorts.'
    ],
    stack: ['Python', 'Gemini AI', 'FFmpeg', 'YouTube API'],
    ctaLabel: 'View Project',
    links: [
      {
        label: 'GitHub',
        icon: 'github',
        href: 'https://github.com/ajaycarlos/cartoonotime',
        external: true
      }
    ]
  },
  {
    id: 'knowledgebit',
    badge: 'K',
    visual: 'assets/screenshots/knowledgebit.png',
    visualType: 'screenshot',
    title: 'KnowledgeBit',
    kind: 'Web App',
    year: '2025',
    subtitle: 'Curated Facts & AI Doubt Solver',
    summary:
      'Random facts informative page with AI integration to ask doubts.',
    highlights: [
      'Interactive random facts explorer with instant refresh and share actions.',
      'Integrated CARLOS AI modal to ask follow-up questions on any fact.',
      'Clean dark/light switcher with retro flip clock and starfield backdrop.'
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'AI Integration'],
    ctaLabel: 'Open Page',
    links: [
      {
        label: 'Open KnowledgeBit',
        icon: 'external',
        href: '/knowledgebit.html',
        external: false
      }
    ]
  },
  {
    id: 'carlos-ai',
    visual: 'assets/screenshots/carlosai.png',
    visualType: 'screenshot',
    title: 'CARLOS^ai',
    displayTitleHtml: '<span class="carlos-pixel">CARLOS<sup>ai</sup></span>',
    kind: 'AI Assistant',
    year: '2025',
    subtitle: 'Conversational Doubt & Thought Clarifier',
    summary:
      'AI to clear your random thoughts and doubts.',
    highlights: [
      'Focused conversational web interface backed by serverless AI API.',
      'Designed for quick curiosity queries and follow-up explanations.'
    ],
    stack: ['JavaScript', 'Serverless API', 'AI Chat'],
    ctaLabel: 'Open Chat',
    links: [
      {
        label: 'Open CARLOS^ai',
        icon: 'external',
        href: '/chat.html',
        external: false
      }
    ]
  }
];

(function initPortfolio() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // DOM References
  const body = document.body;
  const experienceView = document.getElementById('experience-view');
  const standardView = document.getElementById('standard-view');
  const toggleExperienceBtn = document.getElementById('toggle-experience');
  const toggleStandardBtn = document.getElementById('toggle-standard');
  const brandHome = document.getElementById('brand-home');
  const stdToExperienceBtn = document.getElementById('std-to-experience');
  const backToTopBtn = document.getElementById('back-to-top');
  const siteHeader = document.querySelector('.site-header');
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const navIndicator = document.getElementById('nav-indicator');
  let activeNavSection = null;

  // Experience Mode DOM
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const bannersLayer = document.getElementById('cloud-banners-layer');
  const scrollPrompt = document.getElementById('scroll-prompt');
  const stopPillDots = document.getElementById('stop-pill-dots');
  const stopPillText = document.getElementById('stop-pill-text');
  const stopPillRestart = document.getElementById('stop-pill-restart');

  // Standard Mode DOM
  const standardProjectList = document.getElementById('standard-project-list');

  // Project Modal DOM
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalKicker = document.getElementById('modal-kicker');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalActions = document.getElementById('modal-actions');

  // =========================================================================
  // Ordered Flight Stops: Stop 1 (Welcome) -> Stop 2 (Self-Intro) -> Stop 3+ (Projects)
  // =========================================================================
  const FLIGHT_STOPS = [
    {
      id: 'welcome',
      kind: 'Flight Intro',
      badge: '>',
      title: 'Take flight.',
      subtitle: 'Ajay Pulikkal · Sky Portfolio',
      summary:
        'Welcome aboard the paper glider. Scroll or swipe forward to glide through the mountain valley—meet who I am and explore the software I build.',
      ctaLabel: 'Glide Ahead',
      isWelcome: true
    },
    {
      id: 'self-intro',
      kind: 'About Me',
      badge: 'A',
      title: 'Ajay Pulikkal',
      subtitle: 'B.Tech Student & Builder · Kerala, India',
      summary:
        "I'm a B.Tech student who builds local-first Android apps, cross-device desktop tools, Chrome extensions, and AI-powered web utilities.",
      highlights: [
        'Creator of JotPay (Android), SMOL (PyQt5 compressor), and NethrLink (PC-Android portal).',
        'Builds practical tools with Kotlin, Python, JavaScript, and Gemini AI.',
        'Focused on crisp UX, minimal bloat, and shipping real software.'
      ],
      stack: ['B.Tech Student', 'Android', 'Python', 'Web'],
      ctaLabel: 'More About Me',
      links: [
        { label: 'About Section', icon: 'external', href: '#about', external: false, jumpToSection: 'about' },
        { label: 'GitHub', icon: 'github', href: 'https://github.com/ajaycarlos', external: true }
      ],
      isIntro: true
    },
    ...PROJECTS.map((project) => ({ ...project, isProject: true }))
  ];

  // =========================================================================
  // Flight Depth & Cloud-Banner Spacing (long airy legs between stops)
  // =========================================================================
  const totalStops = FLIGHT_STOPS.length;
  const FIRST_STOP_Z = 2.0; // Extended runway for smooth TPP -> FPP transition before Stop 1
  const STOP_SPACING = 4.9; // Wide wind-gliding gaps requiring meaningful scroll between stops
  const BANNER_VIEW_DZ = 0.38; // Sweet spot distance where cloud-banner is full readable scale
  const FOCAL_DIST = 0.34;
  const END_BANNER_Z = FIRST_STOP_Z + totalStops * STOP_SPACING - 0.55;
  const MAX_CAM_Z = END_BANNER_Z - 0.44;

  const stopTargetCamZs = FLIGHT_STOPS.map((_, i) => FIRST_STOP_Z + i * STOP_SPACING - BANNER_VIEW_DZ);

  // Camera, Glider Physics & Stop-and-Scroll Gate State
  let activeMode = 'standard'; // Default to Standard view on load ('standard' | 'experience')
  let cameraZ = 0;
  let targetZ = 0;
  let lastCameraZ = 0;
  let gliderRoll = 0;
  let gliderPitch = 0;
  let gliderYaw = 0;
  let smoothVelocity = 0;
  let idleTime = 0;
  let hasScrolledOnce = false;
  let lastFrameTime = performance.now();
  let viewWidth = window.innerWidth;
  let viewHeight = window.innerHeight;
  let lastTriggerEl = null;

  // Stop-and-Scroll Lock State (prevents flying past banners on continuous scroll)
  let lockedStopIndex = -1;
  let lockTimestamp = 0;
  let lastWheelTime = 0;
  let lastWheelDir = 0;
  let prevWheelAbs = 0;
  let lastClearedStopIndex = -1;
  let isTouching = false;
  let touchCanUnlock = true;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  // Deterministic pseudo-random generator
  function mulberry32(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Sweeping aerial valley flight path
  function pathCurveX(z) {
    return 0.88 * Math.sin(z * 0.44) + 0.34 * Math.sin(z * 0.96 + 0.85);
  }

  function pathCurveSlope(z) {
    return 0.88 * 0.44 * Math.cos(z * 0.44) + 0.34 * 0.96 * Math.cos(z * 0.96 + 0.85);
  }

  // Soft valley floor elevation (dips gently in center, rises along canyon flanks)
  function valleyElevation(lateralX, z) {
    const absX = Math.abs(lateralX);
    const walls = Math.pow(absX * 0.42, 1.65) * 0.52;
    const undulation = 0.08 * Math.sin(z * 0.9 + lateralX * 0.8) + 0.045 * Math.cos(z * 1.9 - lateralX * 1.3);
    return -0.68 + walls + undulation;
  }

  // Project a 3D world point (relative to curving valley path) into 2D viewport coordinates
  function projectWorldPoint(worldX, worldY, worldZ, camZ, rollRad, pitchRad) {
    const dz = worldZ - camZ;
    if (dz <= 0.06 || dz > 6.8) return null;

    const tangentCurve = (pathCurveX(worldZ) - pathCurveX(camZ) - pathCurveSlope(camZ) * dz) * 1.05;
    const rx = worldX + tangentCurve;
    const ry = worldY;

    // Apply subtle camera pitch & bank roll around optical axis
    const p = FOCAL_DIST / dz;
    const baseScreenX = rx * p * (viewWidth * 0.36);
    const baseScreenY = (-ry * p + pitchRad * 0.55) * (viewHeight * 0.52);

    const cosR = Math.cos(rollRad);
    const sinR = Math.sin(rollRad);
    const rotX = baseScreenX * cosR - baseScreenY * sinR;
    const rotY = baseScreenX * sinR + baseScreenY * cosR;

    const horizonY = viewHeight * 0.36;
    return {
      x: viewWidth * 0.5 + rotX,
      y: horizonY + rotY,
      scale: p,
      dz
    };
  }

  // =========================================================================
  // Aerial Scenery Generation (Wind Ribbons, Streamlines, 3D Clouds, Stars)
  // =========================================================================
  const rand = mulberry32(20261213);
  const maxWorldZ = END_BANNER_Z + 4.5;

  const STARS = Array.from({ length: 42 }, () => ({
    nx: rand(),
    ny: 0.03 + rand() * 0.29,
    r: 0.65 + rand() * 1.05,
    alpha: 0.16 + rand() * 0.36,
    phase: rand() * Math.PI * 2
  }));

  const HORIZON_CLOUDS = [
    { nx: 0.16, ny: 0.17, scale: 0.78, speed: 0.0022 },
    { nx: 0.48, ny: 0.13, scale: 1.02, speed: 0.0015 },
    { nx: 0.82, ny: 0.19, scale: 0.72, speed: 0.0019 }
  ];

  // Sweeping 3D wind current / updraft ribbons along the flight corridor
  const WIND_RIBBONS = [];
  for (let z = 0.65; z < maxWorldZ; z += 0.62) {
    const side = rand() > 0.5 ? 1 : -1;
    WIND_RIBBONS.push({
      zStart: z,
      length: 1.45 + rand() * 1.0,
      xBase: side * (0.32 + rand() * 0.95),
      yBase: -0.08 + (rand() - 0.35) * 0.36,
      ampX: 0.18 + rand() * 0.24,
      ampY: 0.12 + rand() * 0.16,
      phase: rand() * Math.PI * 2,
      accent: rand() < 0.28
    });
  }

  // 3D drifting sky clouds passing by left & right of the flight path
  const SKY_CLOUDS_3D = [];
  for (let z = 0.85; z < maxWorldZ; z += 0.85) {
    const side = rand() > 0.5 ? 1 : -1;
    SKY_CLOUDS_3D.push({
      x: side * (1.25 + rand() * 2.1),
      y: 0.08 + rand() * 0.46,
      z: z + rand() * 0.4,
      scale: 0.8 + rand() * 0.78,
      driftSpeed: (rand() - 0.5) * 0.045
    });
  }

  // Airspeed wind streamlines rushing past the glider (denser, cleaner streaks)
  const WIND_STREAKS = Array.from({ length: 56 }, (_, idx) => ({
    x: (rand() > 0.5 ? 1 : -1) * (0.24 + rand() * 1.65),
    y: -0.28 + rand() * 0.78,
    zOffset: (idx / 56) * 4.4,
    len: 0.24 + rand() * 0.42,
    alpha: 0.22 + rand() * 0.34,
    crimson: idx % 9 === 0
  }));

