# ContechDC public demo

A vendored copy of the ContechDC backend that runs inside the portfolio's
Vercel project as the function `api/contechdc.js`. The frontend is built into
`public/contechdc/` and served at `/contechdc/`.

Everything in `data/demo.sqlite` is invented sample data: two sample projects,
six demo accounts and about sixty records. No real project or company data is
included.

Demo accounts (password `Demo@2026`):

| Role | Username |
| --- | --- |
| Administrator | `admin.demo` |
| Document controller | `dc.demo` |
| Engineer | `engineer.demo` |

## How it behaves

- Each serverless instance copies the seed database to its temp directory and
  resets it to the seed every six hours, so changes made in the demo do not last.
- The three demo accounts get a fixed session token per user, so a sign-in
  keeps working when a request lands on another instance.
- Editing or deleting accounts and deleting projects are turned off.

## Updating from ContechDC

Source: `joseph-reda/ContechDC`, branch `demo/public-subpath`.

1. Copy `backend/*.js` (server, db, http-app, word, office-zip, checklists,
   excel-files, report-excel), `backend/templates/`, the tracked `Files/`
   templates, and `src/utils/{checklistDepartments,documentNumber,serialOrdering}.js`.
2. Build the frontend from the ContechDC folder (PowerShell):

   ```powershell
   $env:VITE_API_URL='/contechdc/api'; $env:VITE_DEMO='1'
   npx vite build --base=/contechdc/ --outDir <portfolio>/public/contechdc --emptyOutDir
   ```
3. Re-seed `data/demo.sqlite` by running the real server against an empty
   database and creating the sample projects, accounts and records through its API.
