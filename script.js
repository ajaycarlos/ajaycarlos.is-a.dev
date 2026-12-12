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

  // =========================================================================
  // Canvas Sky, Distant Mountain Ridges, Ground Contours & Wind Currents
  // =========================================================================
  function depthAlpha(dz, maxDist = 5.6) {
    if (dz > maxDist - 1.1) return Math.max(0, (maxDist - dz) / 1.1) * 0.55;
    if (dz > 2.0) return 0.55 + ((maxDist - 1.1 - dz) / (maxDist - 3.1)) * 0.45;
    if (dz < 0.18) return Math.max(0, (dz - 0.06) / 0.12);
    return 1;
  }

  function sharpMountainHeight(wx, freq1, freq2, amp1, amp2) {
    // Triangle-wave faceted ridge profile for crisp alpine peaks
    const t1 = 1 - Math.abs(((wx * freq1) % 2 + 2) % 2 - 1);
    const t2 = 1 - Math.abs(((wx * freq2 + 0.65) % 2 + 2) % 2 - 1);
    return t1 * amp1 + t2 * amp2;
  }

  function drawSkyAndMountains(horizonY, camXOffset, rollRad, pitchRad, nowSec) {
    // Pure black-charcoal dark-mode sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, viewHeight);
    skyGrad.addColorStop(0, '#040404');
    skyGrad.addColorStop(0.36, '#0b0b0b');
    skyGrad.addColorStop(0.62, '#090909');
    skyGrad.addColorStop(1, '#060606');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewWidth, viewHeight);

    ctx.save();
    // Apply horizon tilt/roll and pitch centered on viewport
    const cx = viewWidth * 0.5;
    const cy = horizonY;
    ctx.translate(cx, cy + pitchRad * viewHeight * 0.30);
    ctx.rotate(rollRad);
    ctx.translate(-cx, -cy);

    // Subtle atmospheric horizon glow behind mountain silhouettes
    const horizonMist = ctx.createLinearGradient(0, horizonY - 90, 0, horizonY + 55);
    horizonMist.addColorStop(0, 'rgba(245, 245, 245, 0)');
    horizonMist.addColorStop(0.55, 'rgba(245, 245, 245, 0.045)');
    horizonMist.addColorStop(1, 'rgba(8, 8, 8, 0)');
    ctx.fillStyle = horizonMist;
    ctx.fillRect(-160, horizonY - 90, viewWidth + 320, 145);

    // Subtle stars in upper night sky
    STARS.forEach((s) => {
      const twinkle = 0.7 + 0.3 * Math.sin(nowSec * 1.4 + s.phase);
      ctx.fillStyle = `rgba(245, 245, 245, ${(s.alpha * twinkle).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.nx * viewWidth, s.ny * viewHeight, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sketchy hand-drawn ink Moon / Sun disc in upper right sky
    const sunX = viewWidth * 0.78 - camXOffset * 26;
    const sunY = viewHeight * 0.15;
    const sunR = Math.min(24, Math.max(15, viewWidth * 0.023));

    const sunGlow = ctx.createRadialGradient(sunX, sunY, sunR * 0.35, sunX, sunY, sunR * 2.8);
    sunGlow.addColorStop(0, 'rgba(245, 245, 245, 0.12)');
    sunGlow.addColorStop(0.5, 'rgba(245, 245, 245, 0.04)');
    sunGlow.addColorStop(1, 'rgba(245, 245, 245, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#f5f5f5';
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.ellipse(sunX, sunY, sunR, sunR * 0.96, 0.14, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(245, 245, 245, 0.45)';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.ellipse(sunX + 1.1, sunY - 0.7, sunR * 1.04, sunR * 0.98, -0.2, 0.4, Math.PI * 1.75);
    ctx.stroke();

    const rayAngles = [0.12, 0.75, 1.38, 2.05, 2.7, 3.35, 4.0, 4.65, 5.28, 5.88];
    rayAngles.forEach((a, idx) => {
      const inner = sunR + 6 + (idx % 2) * 2;
      const outer = sunR + 12 + (idx % 3) * 3.5;
      ctx.strokeStyle = idx % 2 === 0 ? 'rgba(245, 245, 245, 0.72)' : 'rgba(245, 245, 245, 0.42)';
      ctx.lineWidth = idx % 2 === 0 ? 1.4 : 1.05;
      ctx.beginPath();
      ctx.moveTo(sunX + Math.cos(a) * inner, sunY + Math.sin(a) * inner);
      ctx.lineTo(sunX + Math.cos(a + 0.03) * outer, sunY + Math.sin(a + 0.03) * outer);
      ctx.stroke();
    });

    // Distant drifting horizon ink clouds
    HORIZON_CLOUDS.forEach((c) => {
      const drift = (nowSec * c.speed) % 1.35;
      const clx = (((c.nx + drift) % 1.35) - 0.17) * viewWidth - camXOffset * 40;
      const cly = c.ny * viewHeight;
      const sc = c.scale * Math.min(1.05, viewWidth / 980);

      ctx.save();
      ctx.translate(clx, cly);
      ctx.scale(sc, sc);
      ctx.fillStyle = 'rgba(8, 8, 8, 0.45)';
      ctx.strokeStyle = 'rgba(245, 245, 245, 0.42)';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-76, 16);
      ctx.bezierCurveTo(-90, 2, -74, -14, -50, -10);
      ctx.bezierCurveTo(-38, -32, -4, -34, 12, -15);
      ctx.bezierCurveTo(32, -23, 60, -11, 52, 4);
      ctx.bezierCurveTo(76, 6, 92, 13, 108, 16);
      ctx.bezierCurveTo(44, 20, -22, 22, -76, 16);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Layered Sharper Alpine Mountain Ridges (V-shaped valley opening in the center)
    const ridgeShift = -camXOffset * 135;
    const span = viewWidth + 300;

    // Layer 1: Far serrated alpine spires
    ctx.fillStyle = '#090909';
    ctx.strokeStyle = 'rgba(245, 245, 245, 0.30)';
    ctx.lineWidth = 1.15;
    ctx.lineJoin = 'miter';
    ctx.beginPath();
    ctx.moveTo(-150, horizonY + 80);
    for (let x = -150; x <= span; x += 22) {
      const wx = x - ridgeShift * 0.45;
      const centerRatio = Math.abs((x - viewWidth * 0.5) / (viewWidth * 0.56));
      const valleyDip = 0.36 + Math.min(1.22, centerRatio * 0.92);
      const peak = (sharpMountainHeight(wx, 0.0046, 0.0118, 52, 24) + 12) * valleyDip;
      ctx.lineTo(x, horizonY - peak);
    }
    ctx.lineTo(span, horizonY + 80);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Layer 2: Mid-distance sharp crags with atmospheric separation
    ctx.fillStyle = '#070707';
    ctx.strokeStyle = 'rgba(245, 245, 245, 0.52)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-150, horizonY + 80);
    for (let x = -150; x <= span; x += 20) {
      const wx = x - ridgeShift * 0.75 + 140;
      const centerRatio = Math.abs((x - viewWidth * 0.5) / (viewWidth * 0.54));
      const valleyDip = 0.26 + Math.min(1.28, Math.pow(centerRatio, 1.12));
      const peak = (sharpMountainHeight(wx, 0.0058, 0.0145, 42, 18) + 8) * valleyDip;
      ctx.lineTo(x, horizonY + 2 - peak);
    }
    ctx.lineTo(span, horizonY + 80);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Layer 3: Foreground canyon ridge silhouettes
    ctx.fillStyle = '#060606';
    ctx.strokeStyle = 'rgba(245, 245, 245, 0.78)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-150, horizonY + 90);
    for (let x = -150; x <= span; x += 24) {
      const wx = x - ridgeShift;
      const centerRatio = Math.abs((x - viewWidth * 0.5) / (viewWidth * 0.50));
      const valleyPass = 0.16 + Math.min(1.36, Math.pow(centerRatio, 1.24));
      const ridge = (sharpMountainHeight(wx, 0.0066, 0.016, 32, 14) + 6) * valleyPass;
      ctx.lineTo(x, horizonY + 4 - ridge);
    }
    ctx.lineTo(span, horizonY + 90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Crisp alpine ridge facet lines on foreground slopes
    ctx.strokeStyle = 'rgba(245, 245, 245, 0.22)';
    ctx.lineWidth = 1.0;
    for (let x = 18; x < viewWidth - 18; x += 48) {
      const wx = x - ridgeShift;
      const centerRatio = Math.abs((x - viewWidth * 0.5) / (viewWidth * 0.50));
      if (centerRatio < 0.26) continue;
      const valleyPass = 0.16 + Math.min(1.36, Math.pow(centerRatio, 1.24));
      const yTop = horizonY + 4 - (sharpMountainHeight(wx, 0.0066, 0.016, 32, 14) + 6) * valleyPass;
      ctx.beginPath();
      ctx.moveTo(x, yTop + 3);
      ctx.lineTo(x + (x < viewWidth * 0.5 ? 16 : -16), yTop + 22);
      ctx.stroke();
    }

    // Horizon valley haze line
    ctx.strokeStyle = 'rgba(245, 245, 245, 0.34)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-150, horizonY + 4);
    ctx.lineTo(span, horizonY + 4);
    ctx.stroke();

    ctx.restore();
  }

  function drawValleyContours(camRoll, camPitch) {
    // Topographic contour lines flowing underneath the glider to convey altitude & speed
    const latLines = [-2.2, -1.65, -1.15, -0.72, -0.35, 0, 0.35, 0.72, 1.15, 1.65, 2.2];
    const minDz = 0.14;
    const maxDz = 5.4;
    const steps = 32;

    ctx.save();
    ctx.lineCap = 'round';

    // Longitudinal topographic valley ridges flowing toward the camera
    latLines.forEach((lx) => {
      const isCenterStream = lx === 0;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const dz = minDz * Math.pow(maxDz / minDz, t);
        const wz = cameraZ + dz;
        const wy = valleyElevation(lx, wz);
        const p = projectWorldPoint(lx, wy, wz, cameraZ, camRoll, camPitch);
        if (p) pts.push(p);
      }

      for (let i = 0; i < pts.length - 1; i++) {
        const alpha = depthAlpha(pts[i].dz, maxDz) * (isCenterStream ? 0.32 : 0.18);
        if (alpha <= 0.01) continue;
        ctx.strokeStyle = isCenterStream
          ? `rgba(245, 245, 245, ${alpha.toFixed(3)})`
          : `rgba(235, 235, 235, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, Math.min(1.75, pts[i].scale * 1.12));
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
        ctx.stroke();
      }
    });

    // Cross-valley topographic contour waves rushing underneath
    const contourStep = 0.42;
    const firstContourZ = Math.floor((cameraZ + 0.16) / contourStep) * contourStep;
    for (let wz = firstContourZ; wz < cameraZ + maxDz; wz += contourStep) {
      const dz = wz - cameraZ;
      if (dz <= 0.12) continue;
      const alpha = depthAlpha(dz, maxDz) * 0.28;
      if (alpha <= 0.015) continue;

      ctx.strokeStyle = `rgba(235, 235, 235, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.75, Math.min(2.0, (FOCAL_DIST / dz) * 1.35));
      ctx.beginPath();
      let started = false;
      for (let lx = -2.4; lx <= 2.41; lx += 0.24) {
        const wy = valleyElevation(lx, wz);
        const p = projectWorldPoint(lx, wy, wz, cameraZ, camRoll, camPitch);
        if (!p) continue;
        if (!started) {
          ctx.moveTo(p.x, p.y);
          started = true;
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      if (started) ctx.stroke();
    }

    ctx.restore();
  }

  function drawWindCurrentsAndClouds(camRoll, camPitch, nowSec) {
    ctx.save();
    ctx.lineCap = 'round';

    // 1. Sweeping 3D Updraft / Wind Ribbons curving gracefully through the sky
    WIND_RIBBONS.forEach((ribbon) => {
      const dzStart = ribbon.zStart - cameraZ;
      const dzEnd = ribbon.zStart + ribbon.length - cameraZ;
      if (dzEnd < 0.12 || dzStart > 5.8) return;

      const segs = 20;
      const pts = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const wz = ribbon.zStart + t * ribbon.length;
        const wave = t * Math.PI * 2 + ribbon.phase + nowSec * 1.25;
        const wx = ribbon.xBase + Math.sin(wave) * ribbon.ampX;
        const wy = ribbon.yBase + 0.08 + Math.cos(wave * 0.85) * ribbon.ampY + t * 0.14;
        const p = projectWorldPoint(wx, wy, wz, cameraZ, camRoll, camPitch);
        if (p) pts.push({ ...p, t });
      }

      for (let i = 0; i < pts.length - 1; i++) {
        const envelope = Math.sin(pts[i].t * Math.PI);
        const alpha = depthAlpha(pts[i].dz, 5.6) * envelope * (ribbon.accent ? 0.50 : 0.40);
        if (alpha <= 0.015) continue;
        ctx.strokeStyle = ribbon.accent
          ? `rgba(245, 245, 245, ${alpha.toFixed(3)})`
          : `rgba(245, 245, 245, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.85, Math.min(2.4, pts[i].scale * 1.48));
        ctx.beginPath();
        ctx.moveTo(pts[i].x, pts[i].y);
        ctx.lineTo(pts[i + 1].x, pts[i + 1].y);
        ctx.stroke();
      }
    });

    // 2. Drifting 3D Ink Clouds passing at varied altitudes
    SKY_CLOUDS_3D.forEach((cloud) => {
      const dz = cloud.z - cameraZ;
      if (dz < 0.25 || dz > 5.8) return;
      const driftX = cloud.x + Math.sin(nowSec * 0.28 + cloud.z) * 0.22 + ((nowSec * cloud.driftSpeed) % 0.7);
      const proj = projectWorldPoint(driftX, cloud.y, cloud.z, cameraZ, camRoll, camPitch);
      if (!proj) return;

      const alpha = depthAlpha(dz, 5.8) * 0.58;
      if (alpha <= 0.02) return;
      const sc = proj.scale * cloud.scale * 1.12;

      ctx.save();
      ctx.translate(proj.x, proj.y);
      ctx.rotate(camRoll);
      ctx.scale(sc, sc);
      ctx.fillStyle = 'rgba(8, 8, 8, 0.78)';
      ctx.strokeStyle = `rgba(240, 240, 240, ${alpha.toFixed(2)})`;
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      ctx.moveTo(-64, 14);
      ctx.bezierCurveTo(-78, 2, -62, -16, -40, -10);
      ctx.bezierCurveTo(-28, -32, 6, -34, 20, -14);
      ctx.bezierCurveTo(42, -20, 66, -8, 58, 8);
      ctx.bezierCurveTo(72, 12, 64, 20, 38, 18);
      ctx.bezierCurveTo(8, 21, -34, 20, -64, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // 3. Fast Wind Streamlines (airspeed rush proportional to scroll velocity + ambient breeze)
    const airspeedBoost = Math.min(3.0, Math.abs(smoothVelocity) * 1.5);
    const loopLen = 4.4;
    WIND_STREAKS.forEach((streak) => {
      const phaseZ = ((streak.zOffset - (cameraZ * 1.38 + nowSec * 0.52)) % loopLen + loopLen) % loopLen;
      const wz = cameraZ + 0.34 + phaseZ;
      const dynamicLen = streak.len * (1 + airspeedBoost * 0.95);
      const p1 = projectWorldPoint(streak.x, streak.y, wz, cameraZ, camRoll, camPitch);
      const p2 = projectWorldPoint(streak.x, streak.y, wz + dynamicLen, cameraZ, camRoll, camPitch);
      if (!p1 || !p2) return;

      const alpha = depthAlpha(p1.dz, 4.5) * streak.alpha * (0.58 + Math.min(0.68, airspeedBoost * 0.36));
      if (alpha <= 0.02) return;
      ctx.strokeStyle = streak.crimson
        ? `rgba(245, 245, 245, ${(alpha * 0.92).toFixed(3)})`
        : `rgba(245, 245, 245, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.75, Math.min(2.0, p1.scale * 1.18));
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    });

    ctx.restore();
  }

  // =========================================================================
  // 3D Paper Glider (Sleek Narrow-Wingspan Dart, TPP -> FPP on Scroll)
  // =========================================================================
  // Dart paper airplane vertices in local space: +Z nose, +X right wing, +Y up
  const GLIDER_VERTS = {
    nose: [0, 0.01, 1.32],
    tailSpine: [0, 0.032, -0.62],
    keelBottom: [0, -0.20, -0.46],
    innerL: [-0.095, 0.078, -0.60],
    innerR: [0.095, 0.078, -0.60],
    wingTipL: [-0.50, 0.145, -0.58],
    wingTipR: [0.50, 0.145, -0.58],
    wingletFrontL: [-0.34, 0.102, 0.03],
    wingletFrontR: [0.34, 0.102, 0.03],
    wingletTopL: [-0.53, 0.225, -0.58],
    wingletTopR: [0.53, 0.225, -0.58]
  };

  // Folded paper faces (drawn back-to-front via painter's sort)
  const GLIDER_FACES = [
    { pts: ['nose', 'keelBottom', 'tailSpine'], fill: '#0b0b0b', stroke: '#f5f5f5', crease: true },
    { pts: ['nose', 'tailSpine', 'innerL'], fill: '#121212', stroke: '#f5f5f5' },
    { pts: ['nose', 'innerR', 'tailSpine'], fill: '#181818', stroke: '#f5f5f5' },
    { pts: ['nose', 'innerL', 'wingTipL'], fill: '#141414', stroke: '#f5f5f5', wingHatch: -1 },
    { pts: ['nose', 'wingTipR', 'innerR'], fill: '#1d1d1d', stroke: '#f5f5f5', wingHatch: 1 },
    { pts: ['wingletFrontL', 'wingTipL', 'wingletTopL'], fill: '#1e1e1e', stroke: '#f5f5f5' },
    { pts: ['wingletFrontR', 'wingletTopR', 'wingTipR'], fill: '#252525', stroke: '#f5f5f5' }
  ];

  function rotateVec3(v, pitch, yaw, roll) {
    let [x, y, z] = v;

    // Roll around Z
    const cr = Math.cos(roll);
    const sr = Math.sin(roll);
    const xr = x * cr - y * sr;
    const yr = x * sr + y * cr;
    x = xr;
    y = yr;

    // Pitch around X
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const yp = y * cp - z * sp;
    const zp = y * sp + z * cp;
    y = yp;
    z = zp;

    // Yaw around Y
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const xy = x * cy + z * sy;
    const zy = -x * sy + z * cy;
    x = xy;
    z = zy;

    return [x, y, z];
  }

  // Clip 3D polygon against near plane z >= nearZ so FPP wing edges sweep cleanly off-screen
  function clipPolyNear(poly, nearZ) {
    if (!poly.length) return [];
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const cur = poly[i];
      const prev = poly[(i + poly.length - 1) % poly.length];
      const curIn = cur[2] >= nearZ;
      const prevIn = prev[2] >= nearZ;

      if (curIn !== prevIn) {
        const t = (nearZ - prev[2]) / (cur[2] - prev[2]);
        out.push([
          prev[0] + (cur[0] - prev[0]) * t,
          prev[1] + (cur[1] - prev[1]) * t,
          nearZ
        ]);
      }
      if (curIn) out.push(cur);
    }
    return out;
  }

  function drawPaperGlider(tppBlend, nowSec) {
    // Camera eye glides smoothly from TPP (behind & slightly above-left showing sleek dart glider)
    // into FPP (tucked right behind the spine looking past the narrow swept wings and sharp dart nose)
    const eyeX = -0.26 * tppBlend;
    const eyeY = 0.56 * tppBlend + 0.25 * (1 - tppBlend);
    const eyeZ = -2.56 * tppBlend - 0.34 * (1 - tppBlend);

    // Subtle camera pitch down in TPP so full glider floats cleanly in frame, leveling in FPP
    const camPitch = -0.15 * tppBlend + gliderPitch * 0.38 * (1 - tppBlend);
    const bobY = prefersReducedMotion.matches ? 0 : Math.sin(nowSec * 1.9) * (0.022 * tppBlend + 0.008 * (1 - tppBlend));

    // In TPP add a natural 3/4 presentation yaw so full sleek paper dart silhouette pops
    const modelYaw = gliderYaw + 0.44 * tppBlend;
    const modelPitch = gliderPitch - 0.03 * tppBlend;
    const modelRoll = gliderRoll - 0.18 * tppBlend;

    const gliderFocal = Math.min(viewWidth, viewHeight * 1.32) * (0.58 * tppBlend + 0.78 * (1 - tppBlend));
    const centerScreenX = viewWidth * 0.5;
    const centerScreenY = viewHeight * (0.47 * tppBlend + 0.61 * (1 - tppBlend));

    function toViewSpace(v) {
      const r = rotateVec3(v, modelPitch, modelYaw, modelRoll);
      const vx = r[0] - eyeX;
      const vy = r[1] + bobY - eyeY;
      const vz = r[2] - eyeZ;

      // Apply camera pitch rotation around X
      const cp = Math.cos(-camPitch);
      const sp = Math.sin(-camPitch);
      return [vx, vy * cp - vz * sp, vy * sp + vz * cp];
    }

    function projectViewPt(pv) {
      return [
        centerScreenX + (pv[0] / pv[2]) * gliderFocal,
        centerScreenY - (pv[1] / pv[2]) * gliderFocal
      ];
    }

    // Transform all vertices once
    const viewVerts = {};
    Object.keys(GLIDER_VERTS).forEach((k) => {
      viewVerts[k] = toViewSpace(GLIDER_VERTS[k]);
    });

    // Draw trailing wingtip wind wisps behind the glider (strongest in TPP, subtle in FPP)
    const tipL = viewVerts.wingletTopL;
    const tipR = viewVerts.wingletTopR;
    ctx.save();
    ctx.lineCap = 'round';
    [tipL, tipR].forEach((tip, idx) => {
      const side = idx === 0 ? -1 : 1;
      const trailPts = [];
      for (let s = 0; s <= 10; s++) {
        const t = s / 10;
        const p = [
          tip[0] - side * t * 0.04 + Math.sin(nowSec * 3.5 + t * 5 + idx) * 0.014 * t,
          tip[1] - t * 0.02 + Math.cos(nowSec * 2.8 + t * 4) * 0.01 * t,
          tip[2] - t * 0.72
        ];
        if (p[2] > 0.10) trailPts.push(projectViewPt(p));
      }
      for (let i = 0; i < trailPts.length - 1; i++) {
        const a = (1 - i / trailPts.length) * (0.40 * tppBlend + 0.22 * (1 - tppBlend));
        ctx.strokeStyle = `rgba(245, 245, 245, ${a.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, 2.0 * (1 - i / trailPts.length));
        ctx.beginPath();
        ctx.moveTo(trailPts[i][0], trailPts[i][1]);
        ctx.lineTo(trailPts[i + 1][0], trailPts[i + 1][1]);
        ctx.stroke();
      }
    });

    // Prepare & depth-sort glider folded panels
    const preparedFaces = GLIDER_FACES.map((face) => {
      const worldPts = face.pts.map((name) => viewVerts[name]);
      const clipped = clipPolyNear(worldPts, 0.08);
      if (clipped.length < 3) return null;
      const avgZ = clipped.reduce((acc, p) => acc + p[2], 0) / clipped.length;
      const screenPts = clipped.map(projectViewPt);
      return { face, avgZ, screenPts };
    }).filter(Boolean);

    preparedFaces.sort((a, b) => b.avgZ - a.avgZ);

    // Draw folded paper faces with crisp hand-drawn ink edges & paper crease shading
    ctx.lineJoin = 'round';
    preparedFaces.forEach(({ face, screenPts }) => {
      ctx.beginPath();
      ctx.moveTo(screenPts[0][0], screenPts[0][1]);
      for (let i = 1; i < screenPts.length; i++) {
        ctx.lineTo(screenPts[i][0], screenPts[i][1]);
      }
      ctx.closePath();

      ctx.fillStyle = face.fill;
      ctx.fill();

      ctx.strokeStyle = face.stroke;
      ctx.lineWidth = 2.1 * (0.85 * tppBlend + 1.05 * (1 - tppBlend));
      ctx.stroke();

      // Subtle paper fold hatching lines along the wings
      if (face.wingHatch && screenPts.length >= 3) {
        const pNose = screenPts[0];
        const pInner = face.wingHatch < 0 ? screenPts[1] : screenPts[2];
        const pOuter = face.wingHatch < 0 ? screenPts[2] : screenPts[1];
        const midEdgeX = (pInner[0] + pOuter[0]) * 0.5;
        const midEdgeY = (pInner[1] + pOuter[1]) * 0.5;

        ctx.strokeStyle = 'rgba(245, 245, 245, 0.22)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(
          pNose[0] + (midEdgeX - pNose[0]) * 0.38,
          pNose[1] + (midEdgeY - pNose[1]) * 0.38
        );
        ctx.lineTo(
          pNose[0] + (midEdgeX - pNose[0]) * 0.86,
          pNose[1] + (midEdgeY - pNose[1]) * 0.86
        );
        ctx.stroke();
      }
    });

    // Crisp central paper spine highlight line running to the nose
    const spineA = viewVerts.tailSpine;
    const spineB = viewVerts.nose;
    const clippedSpine = clipPolyNear([spineA, spineB], 0.08);
    if (clippedSpine.length >= 2) {
      const s0 = projectViewPt(clippedSpine[0]);
      const s1 = projectViewPt(clippedSpine[1]);
      ctx.strokeStyle = 'rgba(245, 245, 245, 0.85)';
      ctx.lineWidth = 1.45;
      ctx.beginPath();
      ctx.moveTo(s0[0], s0[1]);
      ctx.lineTo(s1[0], s1[1]);
      ctx.stroke();
    }

    ctx.restore();
  }

  function renderSkyCanvas(nowSec) {
    if (!ctx || !canvas) return;
    const horizonY = viewHeight * 0.36;
    const tppBlend = 1 - smoothstep(0.02, 0.72, cameraZ);
    const camXOffset = pathCurveSlope(cameraZ);
    const worldRoll = gliderRoll * (0.44 + 0.34 * (1 - tppBlend));
    const worldPitch = gliderPitch * (0.48 * (1 - tppBlend));

    drawSkyAndMountains(horizonY, camXOffset, worldRoll, worldPitch, nowSec);
    drawValleyContours(worldRoll, worldPitch);
    drawWindCurrentsAndClouds(worldRoll, worldPitch, nowSec);
    drawPaperGlider(tppBlend, nowSec);
  }

  // =========================================================================
  // Shared SVG Icon & Project Logo Helpers
  // =========================================================================
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function createIconSvg(iconName) {
    if (!iconName) return null;
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'btn-icon');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');

    if (iconName === 'github') {
      svg.setAttribute('fill', 'currentColor');
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute(
        'd',
        'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z'
      );
      svg.appendChild(path);
      return svg;
    }

    if (iconName === 'play') {
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      const p1 = document.createElementNS(SVG_NS, 'path');
      p1.setAttribute('d', 'M4.5 3.2L19.8 12 4.5 20.8V3.2z');
      const p2 = document.createElementNS(SVG_NS, 'path');
      p2.setAttribute('d', 'M4.5 3.6l10.6 10.6');
      const p3 = document.createElementNS(SVG_NS, 'path');
      p3.setAttribute('d', 'M4.5 20.4l10.6-10.6');
      svg.append(p1, p2, p3);
      return svg;
    }

    if (iconName === 'microsoft') {
      svg.setAttribute('fill', 'currentColor');
      [
        { x: '3', y: '3', w: '8', h: '8' },
        { x: '13', y: '3', w: '8', h: '8' },
        { x: '3', y: '13', w: '8', h: '8' },
        { x: '13', y: '13', w: '8', h: '8' }
      ].forEach((r) => {
        const rect = document.createElementNS(SVG_NS, 'rect');
        rect.setAttribute('x', r.x);
        rect.setAttribute('y', r.y);
        rect.setAttribute('width', r.w);
        rect.setAttribute('height', r.h);
        svg.appendChild(rect);
      });
      return svg;
    }

    // Default external / open icon
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M7 17L17 7M9 7h8v8');
    svg.appendChild(path);
    return svg;
  }

  function createProjectLogo(item, imgClass, wrapClass = null) {
    if (!item.logo) return null;

    const img = document.createElement('img');
    img.className = imgClass;
    img.src = item.logo;
    img.alt = '';
    img.loading = 'lazy';

    if (wrapClass) {
      const wrap = document.createElement('div');
      wrap.className = wrapClass;
      wrap.setAttribute('aria-hidden', 'true');
      img.addEventListener('error', () => {
        wrap.remove();
      });
      wrap.appendChild(img);
      return wrap;
    }

    img.setAttribute('aria-hidden', 'true');
    img.addEventListener('error', () => {
      img.remove();
    });
    return img;
  }

  // =========================================================================
  // Dynamic 3D-Projected Drifting Cloud-Banners (Left/Right of Flight Line)
  // =========================================================================
  const bannerNodes = [];

  function createCloudSvgBackdrop() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'cloud-banner-svg');
    svg.setAttribute('viewBox', '0 0 510 265');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');

    // Billowing hand-drawn cloud outline around banner body
    const cloudPath = document.createElementNS(SVG_NS, 'path');
    cloudPath.setAttribute('class', 'cloud-banner-fill');
    cloudPath.setAttribute(
      'd',
      'M58 214 C24 214, 10 186, 24 162 C6 138, 18 96, 48 86 C42 48, 78 20, 122 30 C148 8, 204 6, 232 28 C264 10, 324 12, 354 36 C394 24, 444 46, 448 86 C484 96, 496 142, 474 170 C486 196, 464 218, 430 214 C394 228, 338 228, 304 216 C262 232, 198 232, 162 216 C126 228, 86 226, 58 214 Z'
    );

    // Inner sketchy hand-drawn ink puff lines
    const sketchPath = document.createElementNS(SVG_NS, 'path');
    sketchPath.setAttribute('class', 'cloud-banner-sketch');
    sketchPath.setAttribute(
      'd',
      'M66 36 C96 22, 134 26, 152 38 M356 44 C394 34, 430 50, 440 74 M44 202 C92 216, 148 212, 182 204 M318 208 C362 216, 410 214, 442 200'
    );

    // Trailing wind-ribbon wisps on edges
    const wispPath = document.createElementNS(SVG_NS, 'path');
    wispPath.setAttribute('class', 'cloud-banner-wisp');
    wispPath.setAttribute(
      'd',
      'M-18 118 Q 8 110, 26 116 M-8 140 Q 12 136, 24 142 M482 112 Q 504 106, 524 114 M478 134 Q 498 132, 514 138'
    );

    svg.append(cloudPath, sketchPath, wispPath);
    return svg;
  }

  function buildCloudBanners() {
    if (!bannersLayer) return;
    bannersLayer.innerHTML = '';
    bannerNodes.length = 0;

    // Ordered Stops: Welcome -> Self-Intro -> Projects
    FLIGHT_STOPS.forEach((stop, idx) => {
      const side = idx === 0 ? -1 : idx % 2 === 1 ? 1 : -1;
      const worldZ = FIRST_STOP_Z + idx * STOP_SPACING;
      const worldY = 0.08 + (idx % 2) * 0.04;

      const anchor = document.createElement('div');
      anchor.className = 'cloud-banner-anchor';

      const floatWrap = document.createElement('div');
      floatWrap.className = 'cloud-banner-float';
      floatWrap.style.animationDelay = `${(-idx * 1.15).toFixed(2)}s`;

      const card = document.createElement('article');
      card.className = stop.isWelcome ? 'cloud-banner cloud-banner--welcome' : 'cloud-banner';
      card.appendChild(createCloudSvgBackdrop());

      const kicker = document.createElement('p');
      kicker.className = 'sign-kicker';
      kicker.textContent = stop.kind;

      const titleRow = document.createElement('div');
      titleRow.className = 'sign-title-row';

      if (!stop.isWelcome && stop.logo) {
        const logoEl = createProjectLogo(stop, 'sign-logo-img');
        if (logoEl) titleRow.appendChild(logoEl);
      }

      const title = document.createElement(idx === 0 ? 'h1' : 'h2');
      title.className = 'sign-title';
      if (stop.displayTitleHtml) {
        title.innerHTML = stop.displayTitleHtml;
      } else {
        title.textContent = stop.title;
      }
      titleRow.appendChild(title);

      const subtitle = document.createElement('p');
      subtitle.className = 'sign-subtitle';
      subtitle.textContent = stop.year ? `${stop.subtitle} · ${stop.year}` : stop.subtitle;

      const desc = document.createElement('p');
      desc.className = 'sign-desc';
      desc.textContent = stop.summary;

      const actionsRow = document.createElement('div');
      actionsRow.className = 'sign-actions';

      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'sign-cta-btn';
      cta.innerHTML = `${stop.ctaLabel || 'View Details'} <span aria-hidden="true">&#8594;</span>`;
      cta.addEventListener('click', (e) => {
        e.stopPropagation();
        if (stop.isWelcome) {
          goToStop(1);
        } else {
          openProjectModal(stop, cta);
        }
      });
      actionsRow.appendChild(cta);

      if (stop.links && stop.links.length) {
        stop.links.forEach((linkCfg) => {
          const iconLink = createLinkElement(linkCfg, 'sign-icon-link', { iconOnly: true });
          actionsRow.appendChild(iconLink);
        });
      }

      card.append(kicker, titleRow, subtitle, desc, actionsRow);
      floatWrap.appendChild(card);
      anchor.appendChild(floatWrap);
      bannersLayer.appendChild(anchor);

      bannerNodes.push({
        el: anchor,
        stopIdx: idx,
        side,
        worldX: side * 0.68,
        worldY,
        worldZ,
        isEnd: false
      });
    });

    // End-of-Flight "BACK TO THE START" Cloud-Banner
    const endAnchor = document.createElement('div');
    endAnchor.className = 'cloud-banner-anchor';
    const endFloat = document.createElement('div');
    endFloat.className = 'cloud-banner-float';
    const endBtn = document.createElement('button');
    endBtn.type = 'button';
    endBtn.className = 'sky-end-banner';
    endBtn.innerHTML = '<span aria-hidden="true">&#8592;</span> Fly back to start';
    endBtn.addEventListener('click', () => {
      jumpToPosition(0, -1);
    });
    endFloat.appendChild(endBtn);
    endAnchor.appendChild(endFloat);
    bannersLayer.appendChild(endAnchor);
    bannerNodes.push({
      el: endAnchor,
      stopIdx: -1,
      side: 0,
      worldX: 0,
      worldY: 0.06,
      worldZ: END_BANNER_Z,
      isEnd: true
    });
  }

  function updateCloudBanners() {
    const mobileScaleCap = viewWidth < 520 ? 0.94 : 1.04;
    const tppBlend = 1 - smoothstep(0.02, 0.72, cameraZ);
    const worldRoll = gliderRoll * (0.44 + 0.34 * (1 - tppBlend));
    const worldPitch = gliderPitch * (0.48 * (1 - tppBlend));

    bannerNodes.forEach((node) => {
      const dz = node.worldZ - cameraZ;
      if (dz < 0.10 || dz > 3.40) {
        node.el.style.opacity = '0';
        node.el.style.visibility = 'hidden';
        node.el.classList.remove('is-interactive', 'is-active-stop');
        return;
      }

      const proj = projectWorldPoint(node.worldX, node.worldY, node.worldZ, cameraZ, worldRoll, worldPitch);
      if (!proj) {
        node.el.style.opacity = '0';
        node.el.style.visibility = 'hidden';
        node.el.classList.remove('is-interactive', 'is-active-stop');
        return;
      }

      // Smooth fade as cloud-banner drifts in from horizon and passes behind camera
      let opacity = 1;
      if (dz > 2.30) opacity = Math.max(0, (3.40 - dz) / 1.10);
      else if (dz < 0.20) opacity = Math.max(0, (dz - 0.10) / 0.10);

      const clampedScale = Math.min(mobileScaleCap, proj.scale * 1.05);
      const margin = viewWidth < 520 ? 164 : 265;
      const safeX = clamp(proj.x, margin, viewWidth - margin);

      // Keep cloud-banners clear of top header and lower paper-glider wings
      const minY = viewWidth < 820 ? 225 : 198;
      const maxY = viewHeight * 0.62;
      const safeY = dz < 0.78 ? clamp(proj.y, minY, maxY) : proj.y;

      node.el.style.visibility = 'visible';
      node.el.style.opacity = opacity.toFixed(3);
      node.el.style.zIndex = String(Math.round(1000 - dz * 100));
      node.el.style.transform = `translate3d(${safeX.toFixed(1)}px, ${safeY.toFixed(1)}px, 0) translate(-50%, -50%) scale(${clampedScale.toFixed(3)})`;

      const interactive = dz >= 0.18 && dz <= 1.15;
      node.el.classList.toggle('is-interactive', interactive);
      node.el.classList.toggle('is-active-stop', node.stopIdx !== -1 && lockedStopIndex === node.stopIdx);
    });
  }

  // =========================================================================
  // Stop-and-Scroll Helpers (Pause/Snap at Every Cloud-Banner)
  // =========================================================================
  function jumpToPosition(zPos, lockIdx) {
    hasScrolledOnce = zPos > 0.01;
    targetZ = clamp(zPos, 0, MAX_CAM_Z);
    lockedStopIndex = lockIdx;
    lockTimestamp = performance.now();
    lastClearedStopIndex = -1;
  }

  function goToStop(index) {
    if (index < 0) {
      jumpToPosition(0, -1);
      return;
    }
    if (index >= stopTargetCamZs.length) {
      jumpToPosition(MAX_CAM_Z, -1);
      return;
    }
    jumpToPosition(stopTargetCamZs[index], index);
  }

  function stepStop(dir) {
    hasScrolledOnce = true;
    if (dir > 0) {
      for (let i = 0; i < stopTargetCamZs.length; i++) {
        if (stopTargetCamZs[i] > targetZ + 0.06) {
          goToStop(i);
          return;
        }
      }
      jumpToPosition(MAX_CAM_Z, -1);
    } else {
      for (let i = stopTargetCamZs.length - 1; i >= 0; i--) {
        if (stopTargetCamZs[i] < targetZ - 0.06) {
          goToStop(i);
          return;
        }
      }
      jumpToPosition(0, -1);
    }
  }

  // =========================================================================
  // Bottom-Left Stop Pill (Dots + Dynamic "Next: Stop X of N" Text)
  // =========================================================================
  let dotButtons = [];

  function buildStopPill() {
    if (!stopPillDots) return;
    stopPillDots.innerHTML = '';
    dotButtons = [];

    const labels = [
      'Launch view (TPP)',
      ...FLIGHT_STOPS.map((s) => s.title)
    ];
    const targetPositions = [0, ...stopTargetCamZs];

    labels.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stop-dot';
      btn.setAttribute('aria-label', label);
      btn.title = label;
      btn.addEventListener('click', () => {
        jumpToPosition(targetPositions[idx], idx === 0 ? -1 : idx - 1);
      });
      stopPillDots.appendChild(btn);
      dotButtons.push(btn);
    });
  }

  function updateStopPill() {
    if (!stopPillText) return;

    let currentDot = 0;
    let statusLabel = `Next: ${FLIGHT_STOPS[0]?.title || 'Take flight.'}`;

    if (cameraZ >= MAX_CAM_Z - 0.22) {
      currentDot = totalStops;
      statusLabel = 'End of flight';
    } else {
      let matchedStop = -1;
      let nextStop = -1;

      for (let i = 0; i < stopTargetCamZs.length; i++) {
        const stopCamZ = stopTargetCamZs[i];
        if (Math.abs(cameraZ - stopCamZ) <= 0.30) {
          matchedStop = i;
          break;
        }
        if (cameraZ < stopCamZ - 0.30 && nextStop === -1) {
          nextStop = i;
        }
      }

      if (matchedStop !== -1) {
        currentDot = matchedStop + 1;
        statusLabel = FLIGHT_STOPS[matchedStop].title;
      } else if (nextStop !== -1) {
        currentDot = nextStop;
        statusLabel = `Next: ${FLIGHT_STOPS[nextStop].title}`;
      } else {
        currentDot = totalStops;
        statusLabel = 'End of flight ahead';
      }
    }

    stopPillText.textContent = statusLabel;

    dotButtons.forEach((dot, idx) => {
      dot.classList.toggle('is-current', idx === currentDot);
      dot.classList.toggle('is-visited', idx < currentDot);
    });

    if (scrollPrompt) {
      scrollPrompt.classList.toggle('is-hidden', hasScrolledOnce || cameraZ > 0.04);
    }
  }

  // =========================================================================
  // Glider Banking, Pitch & Aggressive Banner-Turn Sync
  // =========================================================================
  function updateGliderFlightDynamics(velocity, dt) {
    idleTime += dt;
    const damp = prefersReducedMotion.matches ? 1 : 1 - Math.exp(-7.5 * dt);
    smoothVelocity += (velocity - smoothVelocity) * damp;

    // Aggressive banking & yawing toward drifting cloud-banners as glider approaches
    let bannerTurnBias = 0;
    for (let i = 0; i < stopTargetCamZs.length; i++) {
      const dzToStop = stopTargetCamZs[i] - cameraZ;
      if (dzToStop > -0.85 && dzToStop < 2.35) {
        const approach = dzToStop >= 0 ? 1 - smoothstep(0.18, 2.35, dzToStop) : 1 - smoothstep(0.10, 0.85, -dzToStop);
        const side = i === 0 ? -1 : i % 2 === 1 ? 1 : -1;
        bannerTurnBias += side * approach;
      }
    }

    const slope = pathCurveSlope(cameraZ);
    const speedFactor = clamp(Math.abs(smoothVelocity) / 1.4, 0, 1);
    const targetRoll = clamp(
      -slope * 0.42 - bannerTurnBias * 0.48 + Math.sin(idleTime * 1.15) * 0.036 * (1 - speedFactor * 0.45),
      -0.74,
      0.74
    );
    const targetYaw = clamp(slope * 0.24 + bannerTurnBias * 0.32, -0.44, 0.44);
    const targetPitch = clamp(
      -smoothVelocity * 0.052 + Math.sin(idleTime * 1.55) * 0.024,
      -0.24,
      0.24
    );

    const rotDamp = prefersReducedMotion.matches ? 1 : 1 - Math.exp(-7.8 * dt);
    gliderRoll += (targetRoll - gliderRoll) * rotDamp;
    gliderYaw += (targetYaw - gliderYaw) * rotDamp;
    gliderPitch += (targetPitch - gliderPitch) * rotDamp;
  }

  // =========================================================================
  // Main 60fps Animation Loop (Experience Mode)
  // =========================================================================
  function tick(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;

    if (activeMode === 'experience') {
      const lerpAlpha = prefersReducedMotion.matches ? 1 : 1 - Math.exp(-9.5 * dt);
      cameraZ += (targetZ - cameraZ) * lerpAlpha;
      if (Math.abs(targetZ - cameraZ) < 0.00025) cameraZ = targetZ;

      // Gentle auto-snap if user paused scrolling right beside a cloud-banner stop
      if (
        lockedStopIndex === -1 &&
        !isTouching &&
        Math.abs(targetZ - cameraZ) < 0.008 &&
        now - lastWheelTime > 260
      ) {
        for (let i = 0; i < stopTargetCamZs.length; i++) {
          if (i !== lastClearedStopIndex && Math.abs(targetZ - stopTargetCamZs[i]) <= 0.18) {
            targetZ = stopTargetCamZs[i];
            lockedStopIndex = i;
            lockTimestamp = now;
            break;
          }
        }
      }

      const velocity = (cameraZ - lastCameraZ) / dt;
      lastCameraZ = cameraZ;

      updateGliderFlightDynamics(velocity, dt);
      renderSkyCanvas(now / 1000);
      updateCloudBanners();
      updateStopPill();
    }

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // Standard View & Project Modal Rendering (from same PROJECTS array)
  // =========================================================================
  function createLinkElement(linkCfg, className, options = {}) {
    const a = document.createElement('a');
    a.className = className;
    a.href = linkCfg.href;

    const iconEl = createIconSvg(linkCfg.icon);
    if (iconEl) a.appendChild(iconEl);

    if (options.iconOnly) {
      a.setAttribute('aria-label', linkCfg.label);
      a.title = linkCfg.label;
    } else {
      const textSpan = document.createElement('span');
      textSpan.textContent = linkCfg.label;
      a.appendChild(textSpan);
    }

    if (linkCfg.external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    if (linkCfg.jumpToSection) {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        closeProjectModal();
        setMode('standard', { scrollTo: linkCfg.jumpToSection });
      });
    }
    return a;
  }

  function renderStandardProjects() {
    if (!standardProjectList) return;
    standardProjectList.innerHTML = '';

    PROJECTS.forEach((project, idx) => {
      const visualSideClass = idx % 2 === 0 ? 'is-visual-right' : 'is-visual-left';
      const row = document.createElement('article');
      row.className = `project-row-item ${visualSideClass}`;
      row.dataset.project = project.id;

      const infoCol = document.createElement('div');
      infoCol.className = 'project-row-info';

      const title = document.createElement('h3');
      title.className = 'project-row-title';
      if (project.displayTitleHtml) {
        title.innerHTML = project.displayTitleHtml;
      } else {
        title.textContent = project.title;
      }

      const meta = document.createElement('p');
      meta.className = 'project-row-meta';
      meta.textContent = project.subtitle ? `${project.kind} · ${project.subtitle}` : project.kind;

      const desc = document.createElement('p');
      desc.className = 'project-row-desc';
      desc.textContent = project.summary;

      const actions = document.createElement('div');
      actions.className = 'project-row-actions';
      (project.links || []).forEach((linkCfg) => {
        actions.appendChild(createLinkElement(linkCfg, 'project-action-btn'));
      });

      infoCol.append(title, meta, desc, actions);
      row.appendChild(infoCol);

      const visualSrc = project.visual || project.logo;
      if (visualSrc) {
        const primaryLink = project.links && project.links[0];
        const visualTag = primaryLink ? 'a' : 'div';
        const visualWrap = document.createElement(visualTag);
        const typeClass = project.visualType === 'screenshot' ? 'project-row-visual--screenshot' : 'project-row-visual--logo';
        visualWrap.className = `project-row-visual ${typeClass}`;

        if (primaryLink) {
          visualWrap.href = primaryLink.href;
          visualWrap.setAttribute('aria-label', `${project.title} — ${primaryLink.label}`);
          if (primaryLink.external) {
            visualWrap.target = '_blank';
            visualWrap.rel = 'noopener noreferrer';
          }
        }

        const img = document.createElement('img');
        img.className = 'project-visual-img';
        img.src = visualSrc;
        img.alt = `${project.title} ${project.visualType === 'screenshot' ? 'screenshot' : 'logo'}`;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          visualWrap.remove();
        });

        visualWrap.appendChild(img);
        row.appendChild(visualWrap);
      }

      standardProjectList.appendChild(row);
    });
  }

  function openProjectModal(project, triggerEl) {
    if (!modal) return;
    lastTriggerEl = triggerEl || document.activeElement;

    modalKicker.textContent = `${project.kind}${project.year ? ` · ${project.year}` : ''}`;
    if (project.displayTitleHtml) {
      modalTitle.innerHTML = project.displayTitleHtml;
    } else {
      modalTitle.textContent = project.title;
    }
    modalSubtitle.textContent = project.subtitle || '';
    modalSummary.textContent = project.summary;

    modalHighlights.innerHTML = '';
    (project.highlights || []).forEach((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      modalHighlights.appendChild(li);
    });
    modalHighlights.hidden = !(project.highlights && project.highlights.length);

    modalTags.innerHTML = '';
    (project.stack || []).forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag-chip';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalActions.innerHTML = '';
    (project.links || []).forEach((linkCfg, idx) => {
      const btnClass = idx === 0 ? 'pixel-btn pixel-btn--primary' : 'pixel-btn pixel-btn--ghost';
      modalActions.appendChild(createLinkElement(linkCfg, btnClass));
    });

    modal.hidden = false;
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  // =========================================================================
  // Mode Switcher (Experience <-> Standard)
  // =========================================================================
  function setMode(mode, options = {}) {
    activeMode = mode === 'standard' ? 'standard' : 'experience';
    body.setAttribute('data-mode', activeMode);

    if (experienceView) experienceView.hidden = activeMode !== 'experience';
    if (standardView) standardView.hidden = activeMode !== 'standard';

    toggleExperienceBtn?.classList.toggle('is-active', activeMode === 'experience');
    toggleExperienceBtn?.setAttribute('aria-pressed', String(activeMode === 'experience'));
    toggleStandardBtn?.classList.toggle('is-active', activeMode === 'standard');
    toggleStandardBtn?.setAttribute('aria-pressed', String(activeMode === 'standard'));

    setActiveNav(activeMode === 'standard' ? options.scrollTo : null);

    if (activeMode === 'experience') {
      resizeCanvas();
      if (!options.skipHash) history.replaceState(null, '', '#experience');
    } else {
      if (options.scrollTo) {
        const targetEl = document.getElementById(options.scrollTo);
        if (targetEl) {
          requestAnimationFrame(() =>
            targetEl.scrollIntoView({ behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' })
          );
        }
        if (!options.skipHash) history.replaceState(null, '', `#${options.scrollTo}`);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
        if (!options.skipHash) history.replaceState(null, '', '#standard');
      }
    }
  }

  function setActiveNav(sectionId) {
    activeNavSection = sectionId || null;
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', activeMode === 'standard' && link.dataset.nav === activeNavSection);
    });

    if (!navIndicator) return;
    if (activeMode !== 'standard' || !activeNavSection) {
      navIndicator.classList.remove('is-visible');
      return;
    }

    const activeLink = navLinks.find((link) => link.dataset.nav === activeNavSection);
    if (!activeLink) {
      navIndicator.classList.remove('is-visible');
      return;
    }

    navIndicator.style.width = `${activeLink.offsetWidth}px`;
    navIndicator.style.transform = `translate3d(${activeLink.offsetLeft}px, 0, 0)`;
    navIndicator.classList.add('is-visible');
  }

  function syncNavToScroll() {
    if (activeMode !== 'standard') {
      setActiveNav(null);
      return;
    }

    const sections = navLinks
      .map((link) => document.getElementById(link.dataset.nav))
      .filter(Boolean);
    if (!sections.length) return;

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      setActiveNav(sections[sections.length - 1].id);
      return;
    }

    const headerH = siteHeader ? siteHeader.offsetHeight : 72;
    const triggerY = window.scrollY + headerH + Math.min(180, window.innerHeight * 0.25);
    let currentId = null;

    for (let i = 0; i < sections.length; i++) {
      const sectionTop = sections[i].getBoundingClientRect().top + window.scrollY;
      if (sectionTop <= triggerY) {
        currentId = sections[i].id;
      }
    }

    setActiveNav(currentId);
  }

  let scrollNavRaf = 0;
  window.addEventListener(
    'scroll',
    () => {
      if (activeMode !== 'standard' || scrollNavRaf) return;
      scrollNavRaf = requestAnimationFrame(() => {
        scrollNavRaf = 0;
        syncNavToScroll();
      });
    },
    { passive: true }
  );

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewWidth = window.innerWidth;
    viewHeight = window.innerHeight;
    canvas.width = Math.round(viewWidth * dpr);
    canvas.height = Math.round(viewHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // =========================================================================
  // Input Listeners (Wheel, Touch Swipe, Keyboard, Mode Toggle, Modal)
  // =========================================================================
  toggleExperienceBtn?.addEventListener('click', () => setMode('experience'));
  toggleStandardBtn?.addEventListener('click', () => setMode('standard'));
  stdToExperienceBtn?.addEventListener('click', () => setMode('experience'));
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
  });

  brandHome?.addEventListener('click', (e) => {
    e.preventDefault();
    if (activeMode === 'experience') {
      jumpToPosition(0, -1);
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', '#standard');
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setMode('standard', { scrollTo: link.dataset.nav });
    });
  });

  stopPillRestart?.addEventListener('click', () => {
    jumpToPosition(0, -1);
  });

  modalBackdrop?.addEventListener('click', closeProjectModal);
  modalClose?.addEventListener('click', closeProjectModal);

  function advanceFlightWithStopGate(rawMove, dir) {
    const prevTargetZ = targetZ;
    const nextTargetZ = clamp(prevTargetZ + rawMove, 0, MAX_CAM_Z);

    if (dir > 0) {
      for (let i = 0; i < stopTargetCamZs.length; i++) {
        const stopZ = stopTargetCamZs[i];
        if (i === lastClearedStopIndex && Math.abs(prevTargetZ - stopZ) < 0.12) continue;
        if (prevTargetZ < stopZ - 0.001 && nextTargetZ >= stopZ - 0.02) {
          targetZ = stopZ;
          return i;
        }
      }
    } else if (dir < 0) {
      for (let i = stopTargetCamZs.length - 1; i >= 0; i--) {
        const stopZ = stopTargetCamZs[i];
        if (i === lastClearedStopIndex && Math.abs(prevTargetZ - stopZ) < 0.12) continue;
        if (prevTargetZ > stopZ + 0.001 && nextTargetZ <= stopZ + 0.02) {
          targetZ = stopZ;
          return i;
        }
      }
    }

    targetZ = nextTargetZ;
    if (lastClearedStopIndex !== -1 && Math.abs(targetZ - stopTargetCamZs[lastClearedStopIndex]) > 0.24) {
      lastClearedStopIndex = -1;
    }
    return -1;
  }

  // Stop-and-Scroll Wheel / Trackpad Scrolling along the flight path
  if (experienceView) {
    experienceView.addEventListener(
      'wheel',
      (e) => {
        if (activeMode !== 'experience' || (modal && !modal.hidden)) return;
        e.preventDefault();
        hasScrolledOnce = true;

        const now = performance.now();
        const rawDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        const unitScale = e.deltaMode === 1 ? 26 : 1;
        const delta = rawDelta * unitScale;
        const absDelta = Math.abs(delta);
        if (absDelta < 0.5) return;

        const dir = delta > 0 ? 1 : -1;

        // If paused at a cloud-banner stop, absorb continuous scroll/inertia until fresh input
        if (lockedStopIndex !== -1) {
          const idleGap = now - lastWheelTime > 220;
          const reversedDir = dir !== lastWheelDir && now - lockTimestamp > 140;
          const freshFlickSpike = now - lockTimestamp > 480 && absDelta > prevWheelAbs * 1.75 + 16;

          if (!idleGap && !reversedDir && !freshFlickSpike) {
            lastWheelTime = now;
            prevWheelAbs = absDelta;
            return;
          }

          lastClearedStopIndex = lockedStopIndex;
          lockedStopIndex = -1;
        }

        lastWheelTime = now;
        lastWheelDir = dir;
        prevWheelAbs = absDelta;

        const hitStop = advanceFlightWithStopGate(delta * 0.00215, dir);
        if (hitStop !== -1) {
          lockedStopIndex = hitStop;
          lockTimestamp = now;
          lastClearedStopIndex = -1;
        }
      },
      { passive: false }
    );

    // Touch Swipe / Drag along the flight path (respects stop-and-scroll gate)
    let touchLastY = 0;
    let touchLastX = 0;
    let touchVelocity = 0;

    experienceView.addEventListener(
      'touchstart',
      (e) => {
        if (activeMode !== 'experience' || e.touches.length !== 1) return;
        isTouching = true;
        touchLastY = e.touches[0].clientY;
        touchLastX = e.touches[0].clientX;
        touchVelocity = 0;
        touchCanUnlock = true;
      },
      { passive: true }
    );

    experienceView.addEventListener(
      'touchmove',
      (e) => {
        if (activeMode !== 'experience' || e.touches.length !== 1 || (modal && !modal.hidden)) return;
        const dy = touchLastY - e.touches[0].clientY;
        const dx = touchLastX - e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
        touchLastX = e.touches[0].clientX;

        const move = Math.abs(dy) >= Math.abs(dx) ? dy : dx;
        if (Math.abs(move) < 1) return;
        hasScrolledOnce = true;

        if (lockedStopIndex !== -1) {
          if (!touchCanUnlock) return;
          lastClearedStopIndex = lockedStopIndex;
          lockedStopIndex = -1;
        }

        const step = move * 0.0068;
        const dir = step > 0 ? 1 : -1;
        touchVelocity = step;

        const hitStop = advanceFlightWithStopGate(step, dir);
        if (hitStop !== -1) {
          lockedStopIndex = hitStop;
          lockTimestamp = performance.now();
          lastClearedStopIndex = -1;
          touchCanUnlock = false;
          touchVelocity = 0;
        }
      },
      { passive: true }
    );

    experienceView.addEventListener(
      'touchend',
      () => {
        isTouching = false;
        if (activeMode !== 'experience') return;
        if (lockedStopIndex === -1 && touchCanUnlock && Math.abs(touchVelocity) > 0.002) {
          const flick = touchVelocity * 6;
          const dir = flick > 0 ? 1 : -1;
          const hitStop = advanceFlightWithStopGate(flick, dir);
          if (hitStop !== -1) {
            lockedStopIndex = hitStop;
            lockTimestamp = performance.now();
            lastClearedStopIndex = -1;
          }
        }
        touchVelocity = 0;
      },
      { passive: true }
    );
  }

  // Keyboard Navigation (cleanly steps cloud-banner to cloud-banner)
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeProjectModal();
      return;
    }

    if (activeMode !== 'experience' || (modal && !modal.hidden)) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' || e.key === 's' || e.key === 'S') {
      e.preventDefault();
      stepStop(1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'w' || e.key === 'W') {
      e.preventDefault();
      stepStop(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      jumpToPosition(0, -1);
    }
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (activeMode === 'standard') setActiveNav(activeNavSection);
  });

  function applyHashRoute() {
    const hash = window.location.hash.replace('#', '').toLowerCase();
    if (hash === 'experience') {
      setMode('experience', { skipHash: true });
    } else if (hash === 'projects' || hash === 'about' || hash === 'contact') {
      setMode('standard', { scrollTo: hash, skipHash: true });
    } else {
      setMode('standard', { skipHash: true });
    }
  }

  window.addEventListener('hashchange', applyHashRoute);

  // Initialize
  resizeCanvas();
  buildCloudBanners();
  buildStopPill();
  renderStandardProjects();
  applyHashRoute();
  syncNavToScroll();
  requestAnimationFrame(tick);
})();
