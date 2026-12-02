import contechQueue from "../assets/projects/contechdc-queue.webp";
import contechAdmin from "../assets/projects/contechdc-admin.webp";
import contechRequest from "../assets/projects/contechdc-request.webp";
import employeeVue from "../assets/projects/employee-vue-card.webp";
import elharafesh from "../assets/projects/elharafesh.webp";
import dermascan from "../assets/projects/dermascan.webp";
import dashboard from "../assets/projects/dashboard.webp";

// Each lead project is one drawing sheet. `marks` are revision clouds placed on a view
// as [left, top, width, height] in percent of the screenshot, each with the note it points to.
export const sheets = [
  {
    slug: "contechdc",
    title: "ContechDC",
    short: "ContechDC",
    summary:
      "A document-control system for construction sites. Engineers raise inspection requests; the document controller reviews, numbers, revises and archives them, and exports Word cover sheets and checklists from templates. Administrators manage users, projects, locations and checklists.",
    stack: ["React 19", "Vite", "Tailwind CSS 4", "Node.js", "SQLite"],
    status: "Self-hosted",
    rev: "2026-11",
    repo: "https://github.com/joseph-reda/ContechDC",
    live: null,
    views: [
      {
        id: "A",
        label: "Document control queue",
        src: contechQueue,
        alt: "Document control queue: counters for records, filters, and inspection requests grouped by project and discipline.",
        marks: [
          {
            box: [3.5, 92.6, 25.5, 5.4],
            note: "Every document number comes from one shared function, so the form, the server and the Word export always agree.",
          },
          {
            box: [80.2, 82.4, 16.6, 5.6],
            note: "Copy All and Archive All act only on records that share the same type, discipline and project.",
          },
          {
            box: [1.5, 22.2, 97, 5.8],
            note: "Counts and filters cover every discipline at once, so the controller sees the whole queue.",
          },
        ],
      },
      {
        id: "B",
        label: "Administrator dashboard",
        src: contechAdmin,
        alt: "Administrator dashboard showing work that needs attention, open requests and revisions, and recent document activity.",
        marks: [
          {
            box: [6, 47, 29, 8.8],
            note: "Administrators land on the work that waits for a decision, then on the operational numbers.",
          },
        ],
      },
      {
        id: "C",
        label: "Engineer request form",
        src: contechRequest,
        alt: "Inspection request form with project, location, description, attachments, drawing references and a checklist selector.",
        marks: [
          {
            box: [38, 71.2, 24, 12.4],
            note: "Checklists are configured per project and discipline, and engineers only see the ones that apply to them.",
          },
        ],
      },
    ],
    caption: "Screens show demonstration data created for this page.",
  },
  {
    slug: "employee",
    title: "Employee Management",
    short: "Employee Mgmt",
    summary:
      "An employee management app, built twice: once with React and Firebase, once with Vue and Tailwind CSS.",
    stack: ["Vue 3", "Vue Router", "Tailwind CSS 4", "React 18", "Firebase"],
    status: "Live",
    rev: "2026-02",
    repo: "https://github.com/joseph-reda/employee-Joseph",
    live: "https://employee-joseph.vercel.app",
    extraLinks: [{ label: "React build, source", href: "https://github.com/joseph-reda/Employee" }],
    views: [
      {
        id: "A",
        label: "Employee sign-in (Vue build)",
        src: employeeVue,
        ratio: "16 / 10",
        alt: "Employee login screen with email and password fields.",
        marks: [],
      },
    ],
    caption: "The app sits behind a login, so this view is the sign-in screen of the Vue build, cropped.",
  },
  {
    slug: "elharafesh",
    title: "Elharafesh Bookstore",
    short: "Elharafesh",
    summary:
      "An Arabic online bookstore for used and vintage books, built with React and styled around literary heritage. The interface is written right to left.",
    stack: ["React", "Tailwind CSS", "React Router", "Context API", "JSON"],
    status: "Live",
    rev: "2026-01",
    repo: "https://github.com/joseph-reda/joseph-reda-Elharafesh",
    live: "https://elharafesh.vercel.app/",
    views: [
      {
        id: "A",
        label: "Storefront home",
        src: elharafesh,
        ratio: "1600 / 736",
        alt: "Elharafesh bookstore home page in Arabic: welcome banner, shop notice and the start of today's new books.",
        marks: [
          { box: [69, 33, 25.5, 14], note: "Headings and alignment run right to left, so the layout mirrors a left-to-right page." },
          { box: [4, 72, 92, 15], note: "A strip explains how the shop works: new books are posted daily at 10 pm on its Facebook page, and reservations are made by comment, WhatsApp or Messenger." },
        ],
      },
    ],
  },
  {
    slug: "dermascan",
    title: "DermaScan",
    short: "DermaScan",
    summary:
      "Graduation project: a skin-disease detection app with a role-based front end and doctor and patient data interactions.",
    stack: ["React", "Redux Toolkit", "Tailwind CSS", "React Router"],
    status: "Live",
    rev: "2025-08",
    repo: "https://github.com/joseph-reda/DermCare",
    live: "https://derm-care-five.vercel.app/",
    views: [
      {
        id: "A",
        label: "Application home",
        src: dermascan,
        ratio: "1600 / 742",
        alt: "DermaScan home screen: welcome banner with Learn More and Login / Register buttons, and a three-step How It Works section.",
        marks: [
          { box: [39.5, 35.5, 21.5, 9.2], note: "Login and register are the way in; the app then shows doctors and patients their own views." },
          { box: [10, 66, 81.5, 20], note: "Three steps explain the flow: upload an image, AI analysis, and insights." },
        ],
      },
    ],
  },
  {
    slug: "dashboard",
    title: "Animated Dashboard",
    short: "Dashboard",
    summary: "A dashboard with charts and clean interface transitions.",
    stack: ["React", "Recharts", "Framer Motion", "Tailwind CSS"],
    status: "Live",
    rev: "2025-02",
    repo: "https://github.com/joseph-reda/Dashboard",
    live: "https://dashboard-mu-tawny-29.vercel.app/",
    views: [
      {
        id: "A",
        label: "Overview",
        src: dashboard,
        ratio: "1280 / 585",
        alt: "Dark dashboard: four summary cards, a line chart of sales by month and a pie chart of category distribution.",
        marks: [
          { box: [11.5, 10, 82.5, 17], note: "Four summary cards sit above the charts." },
          { box: [11.5, 30, 40.5, 62], note: "A smooth line chart of sales by month, drawn with Recharts." },
          { box: [53.5, 30, 40.5, 62], note: "A pie chart of category distribution with each segment labelled by its share." },
        ],
      },
    ],
    caption: "The figures in this demo are sample data.",
  },
];

// Earlier work, kept as a register: one row per drawing, with live and source links.
export const register = [
  { title: "Contech DC Dashboard (first version)", stack: "React", year: "2026", live: "https://contech-dc-dashboard.vercel.app", repo: "https://github.com/joseph-reda/Contech-DC-Dashboard" },
  { title: "YouTube Clone", stack: "React, Real API, Tailwind CSS", year: "2024", live: "https://youtube-clone-amber-kappa.vercel.app/", repo: "https://github.com/joseph-reda/Youtube-Clone" },
  { title: "Gemini Clone", stack: "React, Real API, Tailwind CSS", year: "2024", live: "https://gemini-clone-rosy-zeta.vercel.app/", repo: null },
  { title: "Movie App", stack: "React, Axios, Bootstrap", year: "2024", live: "https://movie-app-ivory-zeta.vercel.app/", repo: "https://github.com/joseph-reda/movie-app" },
  { title: "E-commerce with Redux Toolkit", stack: "React, Redux Toolkit, Tailwind CSS", year: "2024", live: "https://ecommerce-redux-chi.vercel.app/", repo: "https://github.com/joseph-reda/Ecommerce-Redux" },
  { title: "E-commerce", stack: "React, Tailwind CSS", year: "2024", live: "https://e-commerce-liard-one.vercel.app/", repo: "https://github.com/joseph-reda/e-commerce" },
  { title: "Social Media App", stack: "JavaScript, Real API, Axios, Tailwind CSS", year: "2024", live: "https://social-media-dun-eight.vercel.app/", repo: "https://github.com/joseph-reda/social-media" },
  { title: "Restaurant Website", stack: "React, Bootstrap", year: "2024", live: "https://restaurant-lake-sigma.vercel.app/", repo: "https://github.com/joseph-reda/restaurant" },
  { title: "Travel Landing Page", stack: "React, Material UI, Tailwind CSS", year: "2024", live: "https://yt-website-seven.vercel.app/", repo: "https://github.com/joseph-reda/YT-website" },
  { title: "Memory Game", stack: "HTML, CSS, JavaScript", year: "2024", live: "https://memory-game-lac-one.vercel.app/", repo: "https://github.com/joseph-reda/memory-game" },
];

// Skills schedule. `match` words are looked up in each sheet's stack to build the "used in" column.
export const skills = [
  { group: "Front end", items: [
    { name: "React", match: ["react"] },
    { name: "Redux Toolkit", match: ["redux"] },
    { name: "JavaScript", match: ["javascript"] },
    { name: "HTML5 and CSS3", match: ["html"] },
    { name: "Vue 3", match: ["vue"] },
  ] },
  { group: "Styling and motion", items: [
    { name: "Tailwind CSS", match: ["tailwind"] },
    { name: "Bootstrap", match: ["bootstrap"] },
    { name: "Framer Motion", match: ["framer"] },
    { name: "Recharts", match: ["recharts"] },
  ] },
  { group: "Back end and data", items: [
    { name: "Node.js", match: ["node"] },
    { name: "SQLite", match: ["sqlite"] },
    { name: "Firebase", match: ["firebase"] },
    { name: "REST APIs, Axios, Postman", match: ["axios", "real api"] },
  ] },
  { group: "Tools and foundations", items: [
    { name: "Git and GitHub", match: [] },
    { name: "Vite", match: ["vite"] },
    { name: "Vercel deployment", match: [] },
    { name: "OOP, data structures and algorithms", match: [] },
  ] },
];

export const sheetNumber = (n) => String(n).padStart(2, "0");
