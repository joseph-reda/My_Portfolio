import contechDc from "../assets/projects/contechdc-dc.webp";
import contechAdmin from "../assets/projects/contechdc-admin.webp";
import contechEngineer from "../assets/projects/contechdc-engineer.webp";
import elharafesh from "../assets/projects/elharafesh.webp";
import dermascan from "../assets/projects/dermascan.webp";
import codeNews from "../assets/projects/code-news.webp";

const DEMO = "/contechdc/login";

// The page shows four projects, in the owner's order: lead, featured, then projects.
export const lead = {
  slug: "elharafesh",
  title: "Elharafesh Bookstore",
  summary:
    "An Arabic online shop for used and rare books, with one copy of each. Visitors search and browse the shelves, build a reservation list and send it to the shop on WhatsApp, already written out with titles and total.",
  built: [
    "Right-to-left storefront with its own Arabic type and colour identity",
    "Arabic search that ignores hamza, taa marbuta and diacritics",
    "Admin area for adding books, uploading covers and marking them sold",
  ],
  stack: ["React 19", "Tailwind CSS", "TanStack Query", "Firebase", "Cloudinary"],
  live: "https://elharafesh.vercel.app/",
  repo: "https://github.com/joseph-reda/joseph-reda-Elharafesh",
  url: "elharafesh.vercel.app",
  src: elharafesh,
  alt: "Elharafesh bookstore home page in Arabic: the shop name in calligraphic type beside three book covers, then three steps for reserving a book.",
};

// The second project. Its public demo runs on invented sample data and offers
// one account per role; `?as=` signs straight in as that account.
export const featured = {
  slug: "contechdc",
  title: "ContechDC",
  summary:
    "A document-control system for construction sites. Engineers raise inspection and concrete-pour requests, the document controller numbers, revises and archives them, and every record exports to the Word cover sheets and checklists the site office files.",
  built: [
    "React front end with three role workspaces and a grouped register",
    "Node.js API with sessions and role permissions, on SQLite",
    "Word and Excel export written from templates, with no office library",
  ],
  stack: ["React 19", "Vite", "Tailwind CSS 4", "Node.js", "SQLite"],
  repo: "https://github.com/joseph-reda/ContechDC",
  demo: DEMO,
  password: "Demo@2026",
  roles: [
    {
      key: "dc",
      label: "Document controller",
      short: "Controller",
      username: "dc.demo",
      path: "/contechdc/dc/all",
      src: contechDc,
      alt: "ContechDC document control queue: record counts, filters, and inspection requests grouped by type, project and discipline.",
      note: "Reviews every request, marks it done, archives it and exports the Word documents.",
    },
    {
      key: "admin",
      label: "Administrator",
      short: "Admin",
      username: "admin.demo",
      path: "/contechdc/admin",
      src: contechAdmin,
      alt: "ContechDC administrator dashboard: work awaiting a decision, open requests and revisions, and recent document activity.",
      note: "Sees what waits for a decision and manages projects, locations and checklists.",
    },
    {
      key: "engineer",
      label: "Engineer",
      short: "Engineer",
      username: "engineer.demo",
      path: "/contechdc/engineer",
      src: contechEngineer,
      alt: "ContechDC inspection request form with project, location, work description, attachments, checklist and drawing references.",
      note: "Raises inspection and pour requests and follows their own records.",
    },
  ],
};

// `repo` is optional: leave it out while the repository is private.
export const projects = [
  {
    slug: "dermascan",
    title: "DermaScan",
    year: "2025",
    summary:
      "My graduation project: a skin-condition screening app where patients upload a photo and doctors and patients each get their own views.",
    built: ["Role-based screens for doctors and patients", "App state in Redux Toolkit, routing with React Router"],
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "React Router"],
    live: "https://derm-care-five.vercel.app/",
    repo: "https://github.com/joseph-reda/DermCare",
    url: "derm-care-five.vercel.app",
    src: dermascan,
    alt: "DermaScan home page: welcome banner with Learn More and Login / Register, and a three-step How It Works section.",
  },
  {
    slug: "code-news",
    title: "Code News",
    year: "2026",
    summary:
      "A mobile news reader that puts AI news first and programming news second. It gathers the feeds of AI companies and tech sites into one Arabic interface, installs like an app and still opens offline.",
    built: ["Serverless function that collects and caches the RSS feeds", "Search, source filters, saved stories and a 14-day activity chart"],
    stack: ["React 19", "Redux Toolkit", "Tailwind CSS 4", "Radix UI", "Vercel Functions"],
    live: "https://code-news-weld.vercel.app/",
    url: "code-news-weld.vercel.app",
    src: codeNews,
    alt: "Code News in Arabic: tabs for AI and programming news, a search field, source filters and a chart of stories per day.",
  },
];

export const skills = [
  { group: "Front end", items: ["React", "JavaScript", "HTML and CSS", "Redux Toolkit", "Context API", "React Router", "Vue 3"] },
  { group: "Styling and motion", items: ["Tailwind CSS", "Responsive layout", "Right-to-left layout", "Bootstrap", "Framer Motion", "Recharts"] },
  { group: "Back end and data", items: ["Node.js", "SQLite", "REST APIs", "Axios", "Firebase"] },
  { group: "Tools", items: ["Git and GitHub", "Vite", "Vercel", "Postman"] },
];
