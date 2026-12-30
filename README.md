# Joseph Reda Rizk — Portfolio

Personal portfolio of a front-end developer. Four projects, in order: Elharafesh Bookstore, ContechDC, DermaScan and Code News. ContechDC can be tried in the browser in any of its three roles.

**Live:** https://my-portfolio-lyart-six-41.vercel.app
**ContechDC demo:** https://my-portfolio-lyart-six-41.vercel.app/contechdc/ (accounts `admin.demo`, `dc.demo`, `engineer.demo`, password `Demo@2026`; invented sample data)

## Stack

React 19 · Vite 7 · Tailwind CSS 4 · self-hosted fonts (Schibsted Grotesk, JetBrains Mono through `@fontsource`). The ContechDC demo is a Node.js serverless function with no npm dependencies, using the built-in `node:sqlite` (Node 22).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173 (the static site; the demo API runs only on Vercel)
npm run build    # production build in dist/
npm run preview  # serve dist/
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/projects.js` | The lead project (Elharafesh), the featured one (ContechDC and its demo roles), the other projects, and the skills list. |
| `src/data/profile.js` | Name, about text, contact links, CV link (the file is `public/Joseph-Reda-Rizk-CV.pdf`). |
| `src/components/` | Header, lead project, featured project, case rows, browser frame, about, contact. |
| `src/assets/projects/` | Screenshots (webp, 1440 x 900), each with a `.json` note on where it came from. |
| `api/contechdc.js` | Serverless function that runs the ContechDC backend for the public demo. |
| `contechdc-demo/` | Vendored ContechDC backend, Word templates and the seeded demo database. See its README. |
| `public/contechdc/` | The ContechDC frontend, built for the `/contechdc/` path. |
| `vercel.json` | Demo routing, the function's included files, and redirects. |

## Add a project

Append an object to `projects` in `src/data/projects.js` with `slug`, `title`, `year`, `summary`, `built`, `stack`, `live`, `repo` (optional), `url` (shown in the frame's address bar), `src` and `alt`.
