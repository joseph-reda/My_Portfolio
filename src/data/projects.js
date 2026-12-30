import contechDc from "../assets/projects/contechdc-dc.webp";
import contechAdmin from "../assets/projects/contechdc-admin.webp";
import contechEngineer from "../assets/projects/contechdc-engineer.webp";
import elharafesh from "../assets/projects/elharafesh.webp";
import movieApp from "../assets/projects/movie-app.webp";
import dermascan from "../assets/projects/dermascan.webp";
import dashboard from "../assets/projects/dashboard.webp";

const DEMO = "/contechdc/login";

// The lead project. Its public demo runs on invented sample data and offers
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

export const projects = [
  {
    slug: "elharafesh",
    title: "Elharafesh Bookstore",
    year: "2026",
    summary:
      "An Arabic online shop for used and vintage books. Visitors search by title or author, filter by category and build a cart; the whole interface reads right to left.",
    built: ["Right-to-left layout and Arabic typography", "Search, category filters and a cart kept in Context"],
    stack: ["React", "Tailwind CSS", "React Router", "Context API"],
    live: "https://elharafesh.vercel.app/",
    repo: "https://github.com/joseph-reda/joseph-reda-Elharafesh",
    url: "elharafesh.vercel.app/category",
    src: elharafesh,
    alt: "Elharafesh bookstore in Arabic: search bar, category filters and a grid of book covers.",
  },
  {
    slug: "movie-app",
    title: "Movie App",
    year: "2024",
    summary:
      "Search any film through the OMDb API, then keep two lists, a watch list and films already watched. The lists survive a reload.",
    built: ["Live search against the OMDb API with Axios", "Lists in a reducer and Context, saved to localStorage"],
    stack: ["React", "Axios", "React Router", "Bootstrap"],
    live: "https://movie-app-ivory-zeta.vercel.app/",
    repo: "https://github.com/joseph-reda/movie-app",
    url: "movie-app-ivory-zeta.vercel.app/add",
    src: movieApp,
    alt: "Movie App search for Inception: results with posters, years, and Add to Watch list and Add to Watched buttons.",
  },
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
    slug: "dashboard",
    title: "Sales Dashboard",
    year: "2025",
    summary:
      "An analytics dashboard with a collapsible sidebar, summary figures, and line, pie and bar charts that animate in. The figures are sample data.",
    built: ["Charts built with Recharts", "Animated panels and sidebar with Framer Motion"],
    stack: ["React", "Recharts", "Framer Motion", "Tailwind CSS"],
    live: "https://dashboard-mu-tawny-29.vercel.app/",
    repo: "https://github.com/joseph-reda/Dashboard",
    url: "dashboard-mu-tawny-29.vercel.app",
    src: dashboard,
    alt: "Dark sales dashboard: four summary figures, a sales line chart, a category pie chart and a bar chart.",
  },
];

export const skills = [
  { group: "Front end", items: ["React", "JavaScript", "HTML and CSS", "Redux Toolkit", "Context API", "React Router", "Vue 3"] },
  { group: "Styling and motion", items: ["Tailwind CSS", "Responsive layout", "Right-to-left layout", "Bootstrap", "Framer Motion", "Recharts"] },
  { group: "Back end and data", items: ["Node.js", "SQLite", "REST APIs", "Axios", "Firebase"] },
  { group: "Tools", items: ["Git and GitHub", "Vite", "Vercel", "Postman"] },
];
