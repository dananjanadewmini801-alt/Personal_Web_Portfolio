# Dananjana Dewmini — Personal Web Portfolio

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
  <img src="https://img.shields.io/badge/GitHub_Pages-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages" />
</p>

A modern, responsive personal developer portfolio built for **Dananjana Dewmini** — BSc (Hons) Software Engineering undergraduate at **BCI Campus, Sri Lanka**, focused on **Front-End, Full-Stack Web, and Mobile Application Development**.

> **Live Site:** *Add your Vercel or GitHub Pages URL here*

---

## Highlights & Features

- **Obsidian Dark & Light Themes:** Deep obsidian dark palette (`#050507`) with Ember Orange (`#f97316`), Warm Gold (`#fbbf24`), and Crimson Rose (`#f43f5e`) accents, plus persistent dark/light mode saved in `localStorage`.
- **Smooth Motion & Micro-Interactions:**
  - Orbital preloader with live percentage progress (`0%`–`100%`)
  - Lenis smooth scrolling & scroll-linked parallax
  - Split-text bouncy word-reveal headings & staggered scroll pop-ups
  - Interactive canvas particle network, subtle cursor glow, 3D tilt cards, and magnetic buttons
- **Cut-Out Portrait Hero:** Transparent portrait composited over an animated gradient orb, orbital rings, floating tech chips, and typewriter role display.
- **Categorized Tech Arsenal:** Filterable skills grouped into *Languages*, *Frameworks & 3D*, *Databases & APIs*, and *Design & Tooling*.
- **Featured Projects & Case Studies:** Custom SVG project banners with interactive case-study modals and category filtering (*All*, *Individual*, *Group*).
- **Printable Curriculum Vitae:** Built-in CV preview modal with one-click **Print / Save as PDF** formatting (`@media print`).
- **Accessible & Zero-Build:** Semantic HTML5, keyboard navigation (`Esc` to close modals/drawers), `prefers-reduced-motion` support, and zero build dependencies.

---

## Featured Projects

| Project | Category | Type | Key Stack |
| :--- | :--- | :--- | :--- |
| **Space Shooter** | Individual | Interactive 3D Web Game | JavaScript, Three.js, Web Audio API, Vite |
| **Bite Vibe** | Individual | Full-Stack & 3D Food Ordering App | Node.js, Express.js, MySQL, Firebase Auth |
| **Life Link** | Individual | Cross-Platform Blood Donation App | Flutter, Dart, Riverpod, Firestore, Google Maps API |
| **Celestial Body Finder** | Group | Desktop Astronomy Software | Python, Tkinter, Matplotlib, VLC, 3D Visualization |
| **AeroSim** | Group | Enterprise Flight Simulation Module | Java, Spring Boot, Spring Data JPA, MySQL |

---

## Project Structure

```text
Personal_Web_Portfolio/
├── assets/
│   ├── profile-cutout.png         # Transparent hero portrait
│   ├── project-space-shooter.svg  # Custom project banner artwork
│   ├── project-bite-vibe.svg
│   ├── project-life-link.svg
│   ├── project-celestial.svg
│   └── project-aerosim.svg
├── index.html                     # Semantic markup & Tailwind CSS CDN config
├── style.css                      # Theme tokens, animations, responsive & print styles
├── scripts.js                     # Portfolio data, canvas particles, Lenis, modals & UI logic
├── favicon.svg                    # Custom vector favicon
├── vercel.json                    # Clean URLs & security/cache headers for Vercel
├── .nojekyll                      # Ensures static assets serve cleanly on GitHub Pages
└── README.md
```

---

## Run Locally

No build step or package installation is required. Open `index.html` directly in your browser, or serve the folder locally:

```bash
npx serve .
```

---

## Deployment

### Option 1: Vercel (Recommended)
1. Push the repository to GitHub.
2. Import **`Personal_Web_Portfolio`** at [vercel.com/new](https://vercel.com/new).
3. Keep **Framework Preset** as `Other` (no build command or output directory needed) and click **Deploy**.

### Option 2: GitHub Pages
1. Open your repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch** → **`main`** / **`/ (root)`** → **Save**.
3. Your site will be live at `https://dananjanadewmini801-alt.github.io/Personal_Web_Portfolio/`.

---

## Customization

- **Projects & Skills:** Update `projectsData` and `skillsData` at the top of `scripts.js`.
- **Theme Colors:** Adjust `--b1`, `--b2`, `--b3`, and `--bg` in `style.css` (plus `brand` in `index.html`).
- **Contact Form:** Currently triggers a pre-filled `mailto:` draft; can be connected to [Formspree](https://formspree.io) or Web3Forms for direct form submissions.

---

## Connect

- **GitHub:** [@dananjanadewmini801-alt](https://github.com/dananjanadewmini801-alt)
- **LinkedIn:** [Dananjana Dewmini](https://www.linkedin.com/in/dananjana-dewmini-2b8233325)
- **Email:** [dananjanadewmini801@gmail.com](mailto:dananjanadewmini801@gmail.com)
