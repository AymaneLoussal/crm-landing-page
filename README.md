# CRM Landing Page

Integration of a CRM landing page (Mixland) from a Figma design.

**Live demo:** https://aymaneloussal.github.io/crm-landing-page/

## Stack

- HTML
- CSS (no framework)
- JavaScript
- [GSAP](https://gsap.com/) + ScrollTrigger for the animations (loaded from a CDN)

## Features

- **Pixel perfect:** colors, fonts, sizes and spacing taken from the Figma file
- **Responsive:** desktop, tablet (1024px) and mobile (768px) with a burger menu
- **Scroll animations:** sections fade up when they appear, numbers count up in the stats section
- **Hover / click transitions:** buttons, nav links, cards, pricing cards, Mixland list
- **Optimized font loading:** preconnect + preload, only the used weights, and the page waits for the fonts (max 3s) to avoid FOUT
- **Accessibility:** keyboard focus outline, `aria` attributes on the menu, animations disabled with `prefers-reduced-motion`

## Project structure

```
crm-landing-page/
├── index.html      # page structure, one <section> per part of the design
├── css/
│   └── style.css   # variables, sections, hover effects, then responsive
├── js/
│   └── main.js     # mobile menu, Mixland list, GSAP animations
└── assets/
    ├── images/
    └── fonts/
```

## Notes

- The Figma file has no images, so grey placeholders are used for the pictures.

## Run locally

Open `index.html` in the browser, or use the Live Server extension in VS Code.
