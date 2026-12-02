# Joseph Reda Rizk — Portfolio

Personal portfolio of a front-end developer, built as a numbered drawing set: every project is a sheet with its own title block, revision clouds mark what to look at, and a sheet index runs down the left edge.

**Live:** https://my-portfolio-lyart-six-41.vercel.app

## Stack

React 19 · Vite 7 · Tailwind CSS 4 · self-hosted fonts (Barlow, Barlow Condensed, Red Hat Mono through `@fontsource`). No runtime dependencies besides React.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve dist/
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/data/projects.js` | The lead sheets, the earlier-work register and the skills schedule. Add a project here and it gets its own sheet. |
| `src/data/profile.js` | Name, about text, contact links, CV link. |
| `src/components/` | One component per sheet type, the title block, the revision cloud and the sheet index. |
| `src/assets/projects/` | Screenshots (webp, 1600 px wide). |
| `vercel.json` | Redirects the old `/portfolio` path to `/`. |

Screenshots of ContechDC show demonstration data created for this page, not real project records.

## Add a project

Append an object to `sheets` in `src/data/projects.js` with `slug`, `title`, `short`, `summary`, `stack`, `status`, `rev`, `repo`, `live` and one or more `views`. A view can carry `marks`: `[left, top, width, height]` boxes in percent of the screenshot, each with the note it points to.
