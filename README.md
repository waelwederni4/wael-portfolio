# Wael Wederni · Portfolio

Personal portfolio of **Wael Wederni**, Mobile & Full Stack Software Engineer and Technical Lead for mobile and PDF digital signature at NeoLedge.

**Live site:** [waelwederni.tn](https://waelwederni.tn)

## Features

- English / French interface (vue-i18n)
- Light and dark theme
- Experience timeline and downloadable CV (EN / FR)
- Project gallery with type filters, search, sorting and a media viewer (screenshots and demo videos)
- Featured projects shown first (apps published on the App Store and Google Play)
- SEO and social previews: meta description, Open Graph, Twitter card and schema.org `Person` data

## Tech stack

Vue 3 (`<script setup>`) · TypeScript · Vite · vue-i18n · SCSS · GitHub Actions · GitHub Pages · Git LFS for media

## Getting started

```bash
npm ci
npm run dev
```

`npm run dev` and `npm run build` first regenerate `public/projects/index.json` from the project folders.

| Script | What it does |
| --- | --- |
| `npm run dev` | Generate the projects index and start the dev server |
| `npm run build` | Generate the projects index and build to `dist/` (also creates `404.html` for SPA routing) |
| `npm run preview` | Serve the production build locally |
| `npm run gen:projects` | Regenerate `public/projects/index.json` only |
| `npm run check:dist` | Check that every image and video referenced by the index exists in `dist/` |

## Adding a project

1. Create a folder `public/projects/<mobile|web|desktop>/<slug>/`.
2. Add a `cover.jpg`, screenshots, and an optional `demo.mp4`.
3. Add a `project.json`:

```json
{
  "featured": false,
  "title": { "en": "My App", "fr": "Mon application" },
  "year": 2026,
  "desc": { "en": "Short description", "fr": "Description courte" },
  "stack": ["Vue.js", "Capacitor"],
  "highlights": [{ "en": "Key result", "fr": "Résultat clé" }],
  "links": { "playstore": "", "appstore": "", "demo": "", "company": "" },
  "cover": "cover.jpg",
  "media": [{ "src": "screen-01.jpg", "device": "phone" }]
}
```

`"featured": true` pins the project at the top of the default "Newest" sort. Keep images at most 1600 px wide and compressed (JPEG quality around 80).

## Editing content

| Content | File |
| --- | --- |
| Name, titles, about text, contact details, CV links | `src/data/profile.ts` |
| Experience timeline | `src/data/experience.ts` |
| Skills | `src/data/skills.ts` |
| Interface text (EN / FR) | `src/i18n/en.json`, `src/i18n/fr.json` |
| CV files | `public/cv/` |

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. The custom domain is set by `public/CNAME`.
