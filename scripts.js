"use strict";

/* ---------------------------------------------------------
   1. DATA
   --------------------------------------------------------- */
const EMAIL = "dananjanadewmini801@gmail.com";

const projectsData = [
  {
    id: "space-shooter",
    title: "Space Shooter — 3D Web Game",
    category: "individual",
    categoryLabel: "Individual Project",
    type: "Interactive 3D Game",
    gradient: "linear-gradient(135deg, #07070b 0%, #431407 55%, #f97316 100%)",
    image: "assets/project-space-shooter.svg",
    summary:
      "Interactive 3D space shooter built with JavaScript and Three.js featuring a 20-level campaign, boss battles, selectable spaceships and persistent player progression.",
    features: [
      "Real-time 3D rendering, lighting and smooth flight controls using Three.js.",
      "20-level campaign with escalating enemy waves and end-of-stage boss battles.",
      "Selectable spaceships, combat drones, power-ups and a ship upgrade system.",
      "Synthesized sound effects via Web Audio API; progress saved in Local Storage."
    ],
    tech: ["JavaScript", "Three.js", "HTML5", "CSS3", "Vite", "Web Audio API", "Local Storage"],
    github: "https://github.com/dananjanadewmini801-alt"
  },
  {
    id: "bite-vibe",
    title: "Bite Vibe — 3D Food Ordering App",
    category: "individual",
    categoryLabel: "Individual Project",
    type: "Full-Stack & 3D Web App",
    gradient: "linear-gradient(135deg, #07070b 0%, #7c2d12 60%, #fbbf24 100%)",
    image: "assets/project-bite-vibe.svg",
    summary:
      "Responsive food-ordering web app with interactive 3D food models, user authentication, dynamic shopping cart management and customer reviews.",
    features: [
      "Interactive 3D food previews so customers can inspect dishes before ordering.",
      "Secure user authentication powered by Firebase Authentication.",
      "Dynamic shopping cart, order summary, ratings/reviews and user profiles.",
      "RESTful backend built with Node.js, Express.js and a relational MySQL database."
    ],
    tech: ["Node.js", "Express.js", "MySQL", "Firebase Auth", "3D Models", "JavaScript"],
    github: "https://github.com/dananjanadewmini801-alt/bitevibe"
  },
  {
    id: "life-link",
    title: "Life Link — Blood Donation Platform",
    category: "individual",
    categoryLabel: "Individual Project",
    type: "Flutter Mobile Application",
    gradient: "linear-gradient(135deg, #07070b 0%, #881337 60%, #f43f5e 100%)",
    image: "assets/project-life-link.svg",
    summary:
      "Cross-platform Flutter app connecting blood donors, recipients and blood banks with real-time emergency requests and geolocation.",
    features: [
      "Real-time emergency blood request broadcasts with instant push notifications (FCM).",
      "Nearby donor search and blood bank discovery integrated with Google Maps API.",
      "Blood bank inventory tracking, donation camp registration and donor history.",
      "Scalable state management built with Flutter Riverpod and Cloud Firestore."
    ],
    tech: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore", "Realtime DB", "Riverpod", "Google Maps API"],
    github: "https://github.com/dananjanadewmini801-alt"
  },
  {
    id: "celestial-body-finder",
    title: "Celestial Body Finder — 3D & Video",
    category: "group",
    categoryLabel: "Group Project",
    type: "Desktop Astronomy Software",
    gradient: "linear-gradient(135deg, #07070b 0%, #78350f 60%, #fbbf24 100%)",
    image: "assets/project-celestial.svg",
    summary:
      "Interactive Python astronomy application to search celestial bodies, inspect physical metrics, explore textured 3D models and watch educational videos.",
    features: [
      "Searchable database of planets, moons and celestial objects with physical data cards.",
      "Interactive textured 3D celestial visualizations inside a space-themed UI.",
      "Embedded video playback using VLC bindings and Matplotlib charts."
    ],
    tech: ["Python", "Tkinter", "Matplotlib", "VLC", "3D Visualization"],
    github: "https://github.com/dananjanadewmini801-alt"
  },
  {
    id: "aerosim",
    title: "AeroSim — Flight Simulation System",
    category: "group",
    categoryLabel: "Group Project",
    type: "Enterprise Java Backend",
    gradient: "linear-gradient(135deg, #07070b 0%, #7c2d12 60%, #f97316 100%)",
    image: "assets/project-aerosim.svg",
    summary:
      "Contributed to the Aircraft Management Module of an enterprise flight-simulation system covering fleet registration, availability tracking and operational statuses.",
    features: [
      "Built RESTful APIs for aircraft registration, fleet updates and status lifecycle tracking.",
      "Implemented the persistence layer with Spring Data JPA and relational MySQL tables.",
      "Collaborated in a multi-developer team using Git branching and GitHub pull requests."
    ],
    tech: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "REST APIs", "Git", "GitHub"],
    github: "https://github.com/dananjanadewmini801-alt"
  }
];

const skillsData = [
  // Languages
  { name: "JavaScript (ES6+)", mono: "JS", cat: "languages", type: "Language", desc: "DOM, async APIs, game loops, Web Audio", c: ["#f97316", "#fbbf24"] },
  { name: "Java", mono: "Jv", cat: "languages", type: "Language", desc: "OOP, enterprise systems, backend services", c: ["#f43f5e", "#f97316"] },
  { name: "Python", mono: "Py", cat: "languages", type: "Language", desc: "Scripting, desktop GUI, data visualization", c: ["#f59e0b", "#fbbf24"] },
  { name: "Dart", mono: "Dt", cat: "languages", type: "Language", desc: "Cross-platform mobile app architecture", c: ["#f97316", "#f43f5e"] },
  { name: "C++", mono: "C+", cat: "languages", type: "Language", desc: "Core algorithms & data structures", c: ["#ea580c", "#fbbf24"] },
  { name: "HTML5 & CSS3", mono: "&lt;/&gt;", cat: "languages", type: "Markup & Style", desc: "Semantic, accessible, responsive UI", c: ["#f97316", "#fb7185"] },
  // Frameworks
  { name: "Tailwind CSS", mono: "Tw", cat: "frameworks", type: "CSS Framework", desc: "Utility-first design systems & theming", c: ["#fbbf24", "#f97316"] },
  { name: "Flutter & Riverpod", mono: "Fl", cat: "frameworks", type: "Framework", desc: "State management, real-time UI, maps", c: ["#f97316", "#f43f5e"] },
  { name: "Three.js", mono: "3D", cat: "frameworks", type: "3D Library", desc: "Interactive models, lighting, WebGL scenes", c: ["#f43f5e", "#fbbf24"] },
  { name: "Spring Boot", mono: "Sb", cat: "frameworks", type: "Framework", desc: "Spring Data JPA, RESTful microservices", c: ["#ea580c", "#f59e0b"] },
  { name: "React", mono: "Rx", cat: "frameworks", type: "Library", desc: "Component-driven single-page apps", c: ["#f97316", "#fbbf24"] },
  { name: "Node.js & Express", mono: "Nd", cat: "frameworks", type: "Runtime", desc: "Full-stack apps, routing, middleware", c: ["#f59e0b", "#f97316"] },
  // Backend
  { name: "MySQL & PostgreSQL", mono: "DB", cat: "backend", type: "Database", desc: "Schema design, queries, joins", c: ["#f97316", "#fbbf24"] },
  { name: "Firebase Suite", mono: "Fb", cat: "backend", type: "Cloud / BaaS", desc: "Auth, Firestore, Realtime DB, FCM", c: ["#fbbf24", "#f43f5e"] },
  { name: "REST APIs & Maps", mono: "{ }", cat: "backend", type: "Integration", desc: "JSON endpoints, geolocation, push alerts", c: ["#f43f5e", "#f97316"] },
  // Tools
  { name: "Figma", mono: "Fg", cat: "tools", type: "UI / UX", desc: "Wireframing, prototyping, component systems", c: ["#f43f5e", "#fb7185"] },
  { name: "Git & GitHub", mono: "Gt", cat: "tools", type: "Version Control", desc: "Branching workflows, team pull requests", c: ["#f97316", "#ea580c"] },
  { name: "VS Code · Vite · IDEs", mono: "IDE", cat: "tools", type: "Build & Tooling", desc: "Android Studio, IntelliJ, fast bundling, Vercel", c: ["#f59e0b", "#fbbf24"] }
];

/* ---------------------------------------------------------
   2. HELPERS
   --------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  $("#toastMsg").textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ---------------------------------------------------------
   3. THEME (persistent dark / light)
   --------------------------------------------------------- */
function initTheme() {
  const root = document.documentElement;
  const icon = $("#themeIcon use");
  const meta = $('meta[name="theme-color"]');
  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    icon.setAttribute("href", theme === "dark" ? "#i-sun" : "#i-moon");
    meta?.setAttribute("content", theme === "dark" ? "#050507" : "#f7f9fd");
  };

  let saved = null;
  try { saved = localStorage.getItem("dd-theme"); } catch { /* storage blocked */ }
  apply(saved || "dark");

  $("#themeToggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("dd-theme", next); } catch { /* ignore */ }
  });
}

/* ---------------------------------------------------------
   4. HEADER: progress bar, scroll state, active link, mobile menu
   --------------------------------------------------------- */
function initHeader() {
  const header = $("#header");
  const bar = $("#scrollProgress");
  const toTop = $("#toTop");
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    header.classList.toggle("scrolled", y > 20);
    const menuOpen = $("#mobileDrawer").classList.contains("open");
    header.classList.toggle("hidden-up", y > lastY && y > 400 && !menuOpen);
    toTop.classList.toggle("show", y > 700);
    lastY = y;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Active nav link via IntersectionObserver
  const links = $$(".nav-link");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  // Mobile menu
  const drawer = $("#mobileDrawer");
  const btn = $("#menuToggle");
  const burger = $("#burger");
  const setMenu = (open) => {
    drawer.classList.toggle("open", open);
    burger.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    open ? window.__lenis?.stop() : window.__lenis?.start();
  };
  btn.addEventListener("click", () => setMenu(!drawer.classList.contains("open")));
  $$(".mobile-link", drawer).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (window.innerWidth >= 768) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
}

/* ---------------------------------------------------------
   5. LIVE CLOCK (Sri Lanka)
   --------------------------------------------------------- */
function initClock() {
  const el = $("#liveClock");
  if (!el) return;
  const tick = () => {
    try {
      el.textContent = new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit", hour12: true
      }) + " LK";
    } catch { el.textContent = "UTC+5:30"; }
  };
  tick();
  setInterval(tick, 20000);
}

/* ---------------------------------------------------------
   6. TYPEWRITER
   --------------------------------------------------------- */
function initTypewriter() {
  const el = $("#typed");
  if (!el) return;
  const words = ["Software Development", "Full-Stack Development", "Front-End Development", "Mobile App Development"];
  if (prefersReducedMotion) { el.textContent = words[0]; return; }

  let w = 0, i = 0, deleting = false;
  const step = () => {
    const word = words[w];
    el.textContent = word.slice(0, i);
    let delay = deleting ? 38 : 85;

    if (!deleting && i === word.length) { delay = 1700; deleting = true; }
    else if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
    else { i += deleting ? -1 : 1; }

    setTimeout(step, delay);
  };
  setTimeout(step, 900);
}

/* ---------------------------------------------------------
   7. SCROLL REVEAL + COUNTERS + TIMELINE
   --------------------------------------------------------- */
let revealObserver;
function observeReveals(root = document) {
  // Hero reveals wait until the preloader has finished (see finishLoading)
  $$(".reveal:not(.in)", root).forEach((el) => {
    if (el.closest("#hero") && !document.body.classList.contains("loaded")) return;
    revealObserver.observe(el);
  });
}

function animateCount(el) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  if (prefersReducedMotion) { el.textContent = target + suffix; return; }
  const duration = 1600;
  const start = performance.now();
  const frame = (now) => {
    const p = clamp((now - start) / duration, 0, 1);
    const eased = 1 - Math.pow(1 - p, 4);
    el.textContent = Math.round(target * eased) + suffix;
    if (p < 1) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function initReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("in");
      revealObserver.unobserve(el);
      // Hand control back to hover/tilt transitions after the entrance finishes
      setTimeout(() => el.classList.add("done"), 1500 + (parseInt(el.style.getPropertyValue("--d")) || 0));
      $$("[data-count]", el).forEach(animateCount);
      if (el.contains($("#timeline"))) $("#timelineFill").style.height = "calc(100% - 12px)";
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });

  observeReveals();
}

/* ---------------------------------------------------------
   8. INTERACTIVE EFFECTS: cursor glow, spotlight, tilt, magnetic
   --------------------------------------------------------- */
function initCursorGlow() {
  const glow = $("#cursorGlow");
  if (!glow || !isFinePointer || prefersReducedMotion) return;
  let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;

  window.addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    glow.classList.add("on");
  }, { passive: true });
  document.addEventListener("mouseleave", () => glow.classList.remove("on"));

  const loop = () => {
    cx += (x - cx) * 0.12;
    cy += (y - cy) * 0.12;
    glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();
}

function initInteractions() {
  if (!isFinePointer) return;

  // Spotlight follows the pointer (event delegation → works for dynamic cards)
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest?.(".spotlight");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, { passive: true });

  if (prefersReducedMotion) return;

  // 3D tilt on project cards & the hero code window
  const tiltMax = 7;
  document.addEventListener("mousemove", (e) => {
    const el = e.target.closest?.("[data-tilt], [data-tilt-self]");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-py * tiltMax).toFixed(2)}deg) rotateY(${(px * tiltMax).toFixed(2)}deg) translateY(-4px)`;
  }, { passive: true });
  document.addEventListener("mouseout", (e) => {
    const el = e.target.closest?.("[data-tilt], [data-tilt-self]");
    if (el && !el.contains(e.relatedTarget)) el.style.transform = "";
  });

  // Magnetic buttons
  $$("[data-magnetic]").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => (btn.style.transform = ""));
  });
}

/* ---------------------------------------------------------
   9. HERO PARTICLE NETWORK (canvas)
   --------------------------------------------------------- */
function initParticles() {
  const canvas = $("#particles");
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  const hero = $("#hero");
  const mouse = { x: -9999, y: -9999 };
  let w = 0, h = 0, dpr = 1, particles = [], running = true, raf;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = clamp(Math.floor((w * h) / 17000), 28, 85);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.6,
      hue: Math.random() > 0.5 ? "249,115,22" : "251,191,36"
    }));
  };

  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  }, { passive: true });
  hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });

  const LINK = 125;
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // gentle repulsion from the cursor
      const mdx = p.x - mouse.x, mdy = p.y - mouse.y;
      const md = Math.hypot(mdx, mdy);
      if (md < 110) { p.x += (mdx / md) * 1.4; p.y += (mdy / md) * 1.4; }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue},0.75)`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < LINK) {
          ctx.strokeStyle = `rgba(${p.hue},${(1 - d / LINK) * 0.28})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
      // connect to cursor
      if (md < 170) {
        ctx.strokeStyle = `rgba(251,191,36,${(1 - md / 170) * 0.42})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
    if (running) raf = requestAnimationFrame(draw);
  };

  // Pause when hero is off-screen or tab hidden (saves battery)
  const toggle = (on) => {
    if (on && !running) { running = true; raf = requestAnimationFrame(draw); }
    if (!on) { running = false; cancelAnimationFrame(raf); }
  };
  new IntersectionObserver(([e]) => toggle(e.isIntersecting)).observe(hero);
  document.addEventListener("visibilitychange", () => toggle(!document.hidden));
  window.addEventListener("resize", resize);

  resize();
  raf = requestAnimationFrame(draw);
}

/* ---------------------------------------------------------
   10. SKILLS
   --------------------------------------------------------- */
const skillGroups = [
  { id: "languages", label: "01 // Languages" },
  { id: "frameworks", label: "02 // Frameworks & 3D" },
  { id: "backend", label: "03 // Databases & APIs" },
  { id: "tools", label: "04 // Design & Tooling" }
];

function renderSkills(filter = "all", animate = false) {
  const grid = $("#skillsGrid");
  const groups = filter === "all" ? skillGroups : skillGroups.filter((g) => g.id === filter);

  grid.innerHTML = groups.map((g) => {
    const items = skillsData.filter((s) => s.cat === g.id);
    return `
      <div class="skill-group">
        <div class="mb-5 flex items-center gap-4">
          <span class="font-mono text-xs font-medium uppercase tracking-[0.16em] text-brand-2">${g.label}</span>
          <span class="h-px flex-1 bg-line/10"></span>
          <span class="font-mono text-[0.7rem] text-muted">${items.length}</span>
        </div>
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          ${items.map((s, i) => `
            <article class="card spotlight skill-card ${animate ? "pop" : "reveal"} p-5" ${animate ? "" : 'data-reveal="zoom"'} data-cat="${s.cat}" style="--d:${i * 75}ms">
              <div class="flex items-start gap-4">
                <div class="mono-tile" style="--c1:${s.c[0]};--c2:${s.c[1]}">${s.mono}</div>
                <div class="min-w-0">
                  <span class="font-mono text-[0.68rem] uppercase tracking-widest text-brand-2">${s.type}</span>
                  <h3 class="mt-0.5 font-display text-base font-bold">${s.name}</h3>
                  <p class="mt-1 text-sm text-muted">${s.desc}</p>
                </div>
              </div>
            </article>`).join("")}
        </div>
      </div>`;
  }).join("");

  if (!animate) observeReveals(grid);
}

function initSkills() {
  renderSkills("all", false);
  const buttons = $$("[data-skill-filter]");
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.toggle("active", b === btn));
    renderSkills(btn.dataset.skillFilter, true);
  }));
}

/* ---------------------------------------------------------
   11. PROJECTS + MODAL
   --------------------------------------------------------- */
function renderProjects(filter = "all") {
  const grid = $("#projectsGrid");
  const list = filter === "all" ? projectsData : projectsData.filter((p) => p.category === filter);

  grid.innerHTML = list.map((p, i) => `
    <article class="card spotlight project-card pop flex flex-col overflow-hidden" data-tilt style="--d:${i * 90}ms">
      <div class="project-banner" style="background:${p.gradient}">
        <img class="project-img" src="${p.image}" alt="${p.title} preview" loading="lazy" decoding="async" />
        <span class="chip relative z-10 !border-white/20 !bg-black/45 !text-white backdrop-blur">${p.categoryLabel}</span>
      </div>
      <div class="flex flex-1 flex-col p-6">
        <span class="font-mono text-[0.7rem] uppercase tracking-widest text-brand-2">${p.type}</span>
        <h3 class="mt-2 font-display text-lg font-bold leading-snug">${p.title}</h3>
        <p class="mt-3 flex-1 text-sm leading-relaxed text-muted">${p.summary}</p>
        <div class="mt-5 flex flex-wrap gap-1.5">
          ${p.tech.slice(0, 4).map((t) => `<span class="tag">${t}</span>`).join("")}
          ${p.tech.length > 4 ? `<span class="tag">+${p.tech.length - 4}</span>` : ""}
        </div>
        <div class="mt-6 flex gap-2.5">
          <button type="button" class="btn btn-primary btn-sm" data-project="${p.id}">Case study</button>
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
            <svg class="icon"><use href="#i-github"></use></svg> Code
          </a>
        </div>
      </div>
    </article>`).join("");
}

function initProjects() {
  renderProjects();

  const buttons = $$("[data-project-filter]");
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.toggle("active", b === btn));
    renderProjects(btn.dataset.projectFilter);
  }));

  $("#projectsGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project]");
    if (btn) openProjectModal(btn.dataset.project, btn);
  });
}

/* ---------------------------------------------------------
   12. MODALS (project case-study + CV) with focus handling
   --------------------------------------------------------- */
let lastFocus = null;
function openModal(modal, trigger) {
  lastFocus = trigger || document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  window.__lenis?.stop();
  setTimeout(() => $("[data-close]", modal)?.focus(), 50);
}
function closeModals() {
  $$(".modal.open").forEach((m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
  document.body.style.overflow = "";
  window.__lenis?.start();
  lastFocus?.focus?.();
}

function openProjectModal(id, trigger) {
  const p = projectsData.find((x) => x.id === id);
  if (!p) return;
  $("#modalCategory").textContent = p.categoryLabel;
  $("#modalType").textContent = p.type;
  $("#modalTitle").textContent = p.title;
  $("#modalDescription").textContent = p.summary;
  $("#modalGithubLink").href = p.github;
  $("#modalFeatures").innerHTML = p.features.map((f) => `
    <li class="flex gap-3"><svg class="icon mt-0.5 text-brand-2"><use href="#i-check"></use></svg><span>${f}</span></li>`).join("");
  $("#modalTech").innerHTML = p.tech.map((t) => `<span class="tag">${t}</span>`).join("");
  openModal($("#projectModal"), trigger);
}

function initModals() {
  $$(".modal").forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close]")) closeModals();
    });
  });
  $$(".open-cv-btn").forEach((btn) => btn.addEventListener("click", () => openModal($("#cvModal"), btn)));
  $("#printCv").addEventListener("click", () => window.print());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });
}

/* ---------------------------------------------------------
   13. CONTACT
   --------------------------------------------------------- */
function initContact() {
  $("#copyEmailBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast("Email copied to clipboard");
    } catch {
      showToast(`Email: ${EMAIL}`);
    }
  });

  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#senderName").value.trim();
    const email = $("#senderEmail").value.trim();
    const subject = $("#senderSubject").value;
    const message = $("#senderMessage").value.trim();

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Please enter your name, a valid email and a message.");
      return;
    }

    const url = `mailto:${EMAIL}?subject=${encodeURIComponent(`${subject} — from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    showToast(`Thanks ${name}! Opening your email app…`);
    window.location.href = url;
    form.reset();
  });
}

/* ---------------------------------------------------------
   13b. AWWWARDS-STYLE MOTION
   Smooth scroll · split-text headings · custom cursor · parallax
   --------------------------------------------------------- */
function initSmoothScroll() {
  if (prefersReducedMotion || typeof window.Lenis !== "function") return;
  const lenis = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    anchors: { offset: -90 }
  });
  window.__lenis = lenis;
  const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

// Wrap each word of the section headings in a mask so they slide up line by line
function initSplitHeadings() {
  $$("main section h2").forEach((h2) => {
    let i = 0;
    const wrap = (inner) => {
      const outer = document.createElement("span");
      outer.className = "split-word";
      const sw = document.createElement("span");
      sw.className = "sw";
      sw.style.setProperty("--w", i++);
      sw.append(inner);
      outer.append(sw);
      return outer;
    };
    [...h2.childNodes].forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          frag.append(/^\s+$/.test(part) ? document.createTextNode(" ") : wrap(document.createTextNode(part)));
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // keep styled spans (e.g. gradient text) intact as one unit
        h2.replaceChild(wrap(node.cloneNode(true)), node);
      }
    });
    h2.classList.add("split");
  });
}

// Dot + trailing ring cursor that reacts to interactive elements
function initCustomCursor() {
  if (!isFinePointer || prefersReducedMotion) return;
  const dot = document.createElement("div");
  const ring = document.createElement("div");
  dot.className = "cursor-dot";
  ring.className = "cursor-ring";
  ring.innerHTML = '<span class="cursor-label"></span>';
  document.body.append(dot, ring);
  document.body.classList.add("has-cursor");

  const label = ring.firstChild;
  let x = -100, y = -100, rx = -100, ry = -100;

  window.addEventListener("mousemove", (e) => {
    x = e.clientX; y = e.clientY;
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    document.body.classList.add("cursor-on");
  }, { passive: true });
  document.addEventListener("mouseleave", () => document.body.classList.remove("cursor-on"));
  window.addEventListener("mousedown", () => ring.classList.add("press"));
  window.addEventListener("mouseup", () => ring.classList.remove("press"));

  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest?.("a, button, .filter-btn, input, textarea, select");
    ring.classList.remove("hover", "text");
    if (!t) return;
    if (t.matches("input, textarea, select")) { ring.classList.add("text"); return; }
    ring.classList.add("hover");
  });

  const loop = () => {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(loop);
  };
  loop();
}

// Scroll-linked parallax using the independent `translate` property
// (so it never fights with the reveal / tilt `transform` animations)
function initParallax() {
  if (prefersReducedMotion) return;
  const items = $$("[data-parallax]");
  const heroLeft = $("#hero .hero-copy");
  let ticking = false;

  const update = () => {
    const vh = window.innerHeight;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const speed = parseFloat(el.dataset.parallax) || 0.1;
      const offset = (r.top + r.height / 2 - vh / 2) * -speed;
      el.style.translate = `0 ${offset.toFixed(1)}px`;
    });
    if (heroLeft) {
      const p = clamp(window.scrollY / (vh * 0.9), 0, 1);
      heroLeft.style.opacity = String(1 - p * 0.85);
      heroLeft.style.translate = `0 ${(p * -60).toFixed(1)}px`;
      heroLeft.style.filter = p > 0.02 ? `blur(${(p * 4).toFixed(2)}px)` : "";
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ---------------------------------------------------------
   14. BOOT
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeader();
  initClock();
  initReveal();       // must run before render* so dynamic cards get observed
  initSkills();
  initProjects();
  initModals();
  initContact();
  initCursorGlow();
  initInteractions();
  initParticles();
  initSmoothScroll();
  initSplitHeadings();
  initCustomCursor();
  initParallax();
  $("#year").textContent = new Date().getFullYear();
});

// Hide preloader once everything is loaded (min. display time for a smooth feel),
// then kick off the hero entrance animations.
let loadingFinished = false;
function finishLoading() {
  if (loadingFinished) return;
  loadingFinished = true;
  if ($("#loaderPct")) $("#loaderPct").textContent = "100%";
  if ($("#loaderBar")) $("#loaderBar").style.width = "100%";
  setTimeout(() => {
    $("#preloader")?.classList.add("hide");
    document.body.classList.add("loaded");
    if (revealObserver) observeReveals($("#hero"));
    initTypewriter();
  }, 140);
}

const bootTime = performance.now();
const minLoaderMs = prefersReducedMotion ? 150 : 1050;
function tickPreloader() {
  if (loadingFinished) return;
  const pct = Math.min(99, Math.round(((performance.now() - bootTime) / minLoaderMs) * 99));
  if ($("#loaderPct")) $("#loaderPct").textContent = `${pct}%`;
  if ($("#loaderBar")) $("#loaderBar").style.width = `${pct}%`;
  if (pct < 99) requestAnimationFrame(tickPreloader);
}
if (!prefersReducedMotion) requestAnimationFrame(tickPreloader);

window.addEventListener("load", () => {
  setTimeout(finishLoading, Math.max(0, minLoaderMs - (performance.now() - bootTime)));
});
// Safety net: never leave the user stuck on the loader (e.g. slow CDN)
setTimeout(finishLoading, 5000);
