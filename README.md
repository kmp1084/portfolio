# Portfolio

![CI](https://github.com/kmp1084/portfolio/actions/workflows/ci.yml/badge.svg)

My personal site — experience, projects, and how to reach me.

**🌐 Live:** https://pawankompally.netlify.app

A deliberately small, fast, statically rendered site. Scores 100 for Performance,
Accessibility, Best Practices and SEO in Lighthouse, and ships no JavaScript that the
first paint depends on.

## Why Angular for a static site

An unusual choice, so the reasoning is worth stating.

Angular is built for applications, and a portfolio is a document. But `outputMode: "static"`
turns the build into a **static site generator**: every route is rendered to real HTML at
build time and **no Node server is emitted**. The output is plain files on a CDN, with the
same deployment profile as any static site.

What that buys:

- **Content paints before the framework loads.** The largest contentful paint on this site
  is a paragraph of prerendered HTML, not something JavaScript assembled after arriving.
- Components, typed data and the Angular toolchain during development.
- No runtime server to pay for, monitor, or keep patched.

The cost is honest: roughly 80&nbsp;KB of compressed framework JavaScript that a
hand-written page wouldn't ship. Because the page is prerendered, that delays
interactivity rather than reading.

## Content is data, not markup

Everything the site displays lives in typed data files under `src/app/content/`. Components
render; they never contain content. Adding a project is one entry in `projects.ts` — no
templates touched.

That constraint is deliberate. A portfolio that's expensive to update doesn't get updated.

## Repository structure

| Path                   | Contents                                                     |
| ---------------------- | ------------------------------------------------------------ |
| `src/app/content/`     | Site data and its types — profile, experience, projects, education |
| `src/app/components/`  | One component per section, plus a reusable tag list           |
| `src/app/side-panel/`  | Sticky identity panel and section navigation                  |
| `src/app/pages/home/`  | The single routed page                                        |
| `public/`              | Served as-is — résumé PDF, images, icons                      |
| `design/`              | Source assets for derived images; not deployed                |

## Tech stack

- **Angular 22** — standalone components, signals, zoneless change detection
- **TypeScript**, **SCSS** with design tokens as custom properties
- **IBM Plex Sans / Mono**, self-hosted, latin subset only
- **Vitest** for unit tests
- **Netlify** — build on push, deploy to CDN

No UI framework and no CSS framework. The whole stylesheet is a few hundred lines.

## Accessibility

Built in rather than retrofitted: a heading hierarchy with no skipped levels, landmark
regions, a skip link, visible focus indicators, a reduced-motion guard, and every
foreground/background pair checked against WCAG AA contrast ratios before it was used.

Section navigation highlights the current section via `IntersectionObserver`, set up inside
`afterNextRender` so it never runs during prerendering — where browser APIs don't exist.

## Getting started

```bash
npm install
npm start          # dev server on http://localhost:4200
```

## Testing

```bash
npm test           # watch mode
ng test --watch=false
```

## Building and deploying

```bash
npm run build      # static output in dist/portfolio/browser
```

Pushing to `main` triggers a Netlify build and deploy. To publish a local build without
consuming build minutes:

```bash
netlify deploy --prod --dir=dist/portfolio/browser
```
