# Akash Creation — website

Static site, no build step. HTML + CSS + vanilla JS.

```
site/
├─ index.html              page markup
├─ css/styles.css          all styling + animations (respects prefers-reduced-motion)
├─ js/data.js              business details, services, 30 portfolio projects  ← edit content here
├─ js/main.js              interactions (filters, lightbox, quote helper, map, hours…)
└─ assets/projects/        30 original project photos (project-01.jpg … project-30.jpg)
   └─ thumbs/              720px thumbnails used in the grid
```

## Preview locally
From the `site` folder:

```
python -m http.server 5173
```
then open http://localhost:5173 — or use the VS Code "Live Server" extension, or simply double-click `index.html`.

## Deploy
Upload the whole `site` folder to any static host (Netlify drop, GitHub Pages, Vercel, cPanel).
