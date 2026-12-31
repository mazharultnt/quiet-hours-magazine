# Quiet Hours (Demo)

A **fictional online magazine** about slow weekends, built with **React + JavaScript + Vite** as a front-end practice project.

> **Honest note:** This is a practice project. The magazine, its articles, authors and comments are all made up (sample content). Product-style photos were generated with AI. There is no backend, no accounts and nothing is published anywhere.

## Progress (10-day plan)
- [x] Day 1: Vite + React setup, design system, header/footer, React Router, sample data, Home page
- [x] Day 2: Articles page with search, category filter, sort and "load more" (state in the URL)
- [x] Day 3: Article page: reading progress, table of contents, reading time, copy link, related articles
- [x] Day 4: Category and author pages, tags
- [x] Day 5: Reading list (bookmarks in localStorage)
- [ ] Day 6: Dark mode and reader text size
- [ ] Day 7: Newsletter form with validation, About, Contact
- [ ] Day 8: Comments (demo, saved in localStorage)
- [ ] Day 9: Loading, error and 404 states, accessibility and mobile checks
- [ ] Day 10: Final polish, screenshots, deploy

## Tech
- React 19, JavaScript (no TypeScript), Vite
- React Router
- CSS Modules + CSS variables (no UI library)
- Fonts via `@fontsource-variable` (Fraunces, Inter)
- Optimized WebP images

## Run locally
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the build
npm run lint
```

## Structure
```
src/components   reusable UI (Header, Footer, Hero, ArticleCard ...)
src/pages        route pages
src/data         sample articles, authors, categories
src/hooks        custom hooks
src/lib          helpers
public/images    WebP images
```

## Deploy (Vercel)
`vercel.json` makes direct links like `/article/small-rituals` work after a page refresh. After deploying, replace the `og:image` path in `index.html` with the full URL of your site (for example `https://your-site.vercel.app/og-image.jpg`) so social previews show the image.
