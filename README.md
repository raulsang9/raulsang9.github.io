# Raúl Sánchez González: interactive CV

Source of **[raulsang9.github.io](https://raulsang9.github.io/)**, the personal website and interactive CV of Raúl Sánchez González, a research engineer working on electric drive control: Field-Oriented and Model Predictive Control for multiphase machines, from simulation to real-time hardware.

## Highlights

- **Data-driven**: every CV section is rendered from a single file, [`data/content.js`](data/content.js).
- **Interactive, with a purpose**: a live multiphase "oscilloscope" in the hero (3/5/7/9 phases and the rotating α–β space vector), project filters with detail dialogs and deep links (`#project-<id>`), and a skills panel that shows where each skill was applied.
- **Print-ready**: "Save CV as PDF" produces a clean A4 CV from the same page.
- **Fast and accessible**: no frameworks, no build step and no third-party requests. Light and dark themes, full keyboard support and reduced-motion support. Lighthouse (local): 97–100 performance, 100 accessibility, best practices and SEO.

## Structure

```
index.html           page shell, SEO / Open Graph / JSON-LD, static hero
data/content.js      CV content (experience, projects, skills, education, honours)
assets/css/          tokens · base · components · print
assets/js/           core · render · scope · ui · main (+ theme-init in <head>)
assets/img/, fonts/, icons/
404.html, robots.txt, sitemap.xml, site.webmanifest
```

## Run locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works; only the self-hosted fonts fall back to system fonts under `file://`.

## Deploy

Pushing to `main` publishes the site through GitHub Pages.

## Credits

Fonts: [Inter](https://rsms.me/inter/) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License. Icons are Feather-style inline SVG.

---
© 2026 Raúl Sánchez González. All rights reserved.
