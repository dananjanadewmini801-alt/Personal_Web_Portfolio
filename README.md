# Dananjana Dewmini — Personal Portfolio

Modern, animated developer portfolio built with **HTML5**, **CSS3 + Tailwind CSS** and **JavaScript (ES6+)**.
No build step — just static files.

## Features
- Dark / light theme (saved in `localStorage`)
- Animated aurora background, particle network, cursor glow, 3D tilt cards, magnetic buttons
- Typewriter hero, animated code window, scroll-reveal, counters, animated timeline
- Filterable skills & projects, project case-study modals, printable CV
- Fully responsive, keyboard accessible, respects `prefers-reduced-motion`

## Structure
```
index.html   – markup (Tailwind classes)
style.css    – custom CSS (animations, theme tokens)
script.js    – interactions + project/skill data (edit data here)
favicon.svg  vercel.json  .nojekyll
```

## Run locally
Open `index.html` in a browser, or serve the folder:
```bash
npx serve .
```

## Deploy

### GitHub Pages
1. Push this folder to a GitHub repo (e.g. `my-portfolio`).
2. **Settings → Pages → Build and deployment → Deploy from a branch** → `main` / `(root)` → Save.
3. Site goes live at `https://<username>.github.io/my-portfolio/`.

### Vercel
1. Push to GitHub, then go to <https://vercel.com/new> and import the repo.
2. Framework preset: **Other** — no build command, no output directory.
3. Click **Deploy**. (Or run `npx vercel` from this folder.)

## Customize
- Projects & skills: edit `projectsData` / `skillsData` at the top of `script.js`.
- Colors: change `--b1`, `--b2`, `--b3` in `style.css`.
- Contact form uses `mailto:`. For a hosted form, swap the submit handler for [Formspree](https://formspree.io) or similar.
- Tailwind is loaded from the CDN for zero-config hosting. For production-grade CSS, compile with the Tailwind CLI and replace the CDN `<script>`.
