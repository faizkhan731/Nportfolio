export const profile = {
  name: "Md Faij",
  email: "kfaiz3361@gmail.com",
  location: "India",
  photo: "/faij.jpg",
  cutout: "/faij-cut.png",
  resume: "/cv.pdf",
  // Rotating lines under the name. Keep these true and specific.
  roles: [
    "Full Stack Developer",
    "MERN, mostly",
    "Frontend to database",
    "Builds APIs and dashboards",
    "Ships on Vercel and Render",
  ],
  socials: {
    github: "https://github.com/faizkhan731/",
    linkedin: "https://www.linkedin.com/in/md-faiz-884440347/",
  },
  // Google Apps Script endpoint that receives the contact form
  formEndpoint:
    "https://script.google.com/macros/s/AKfycbzn__Z3rkjsUPlPDll7NadWpS-l_Il9zvSudJnFHU4iPQZBDUxJEcOhJ7jKEfjXxf_pXQ/exec",
};

export const hero = {
  tagline: "I build the whole thing, end to end.",
  intro:
    "I'm Md Faij, a full stack developer in India. I build web apps from the React screen down to the database.",
  primary: "See the work",
  secondary: "Email me",
  status: "Open to full-time roles",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const about = {
  // words wrapped in the highlight list get the accent colour
  statement:
    "I build the screen, the API and the database behind it, so a farmer, a traveller or a student can just get things done.",
  highlight: ["screen,", "API", "database", "get", "things", "done."],
  paragraphs: [
    "Right now I'm a full stack developer at KheetiBazaar, an agri-marketplace that connects farmers directly with buyers. I built the admin and user dashboards, the login, the product listings and the database work behind them.",
    "I started on the frontend: an internship at Zoro Innovations, then Rasu Trip, a travel booking site I made fully mobile responsive. Today I'm MERN-first, with Next.js, Vue and MySQL when the job calls for them.",
  ],
  principles: [
    { title: "Own the whole stack", text: "A feature goes from the React page to the API to the database in one pair of hands, so nothing gets lost in handoffs." },
    { title: "Every screen size", text: "Rasu Trip and my other builds had to work on phones, so I treat small screens as a requirement, not an afterthought." },
    { title: "Build parts once", text: "Since my Zoro internship I've written components to be reused, not copied." },
    { title: "Put it online", text: "Three of the four projects below are live on the internet. The fourth is private client work." },
  ],
};

export const sections = {
  about: { label: "Title block", title: "The engineer" },
  experience: { label: "Where I've worked", title: "Revision history" },
  projects: { label: "Selected drawings", title: "Things I've built" },
  contact: { label: "Open for full-time roles", title: "Got something to build?" },
};

export const contactCopy = {
  sub: "I'm open to full-time roles. Send a note and I'll reply by email.",
  helper: "Your name, your email and a few lines on what you need. That's enough.",
  success: "Got it. I'll reply to your email soon.",
};

export const stackGroups = [
  { title: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Vue.js", "Tailwind CSS"] },
  { title: "Backend & APIs", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"] },
  { title: "Databases", items: ["MongoDB", "MySQL"] },
  { title: "Deploy & Tooling", items: ["Git", "Docker", "Vercel", "Netlify", "Render"] },
];

export const experiences = [
  {
    company: "TPSKKheetiBazaar31 Services Pvt Ltd",
    role: "Full Stack Developer",
    duration: "2025 — Present",
    current: true,
    description:
      "Building KheetiBazaar, an agri-marketplace that connects farmers directly with buyers. I built the admin and user dashboards, authentication, product listings and the database integrations behind them.",
    skills: ["React.js", "Node.js", "Express.js", "MySQL", "MongoDB", "REST APIs"],
  },
  {
    company: "Rasutrip Websoft Technologies",
    role: "Frontend Developer",
    duration: "2025",
    description:
      "Built and maintained the frontend of Rasu Trip, a travel booking platform: the booking pages, cleaner layouts, and fully mobile-responsive pages across the product.",
    skills: ["React.js", "Next.js", "Tailwind CSS", "API Integration", "UI/UX"],
  },
  {
    company: "Zoro Innovations",
    role: "Web Developer Intern",
    duration: "2023 — 2024",
    description:
      "My first real codebase. Responsive pages, a set of reusable components, and performance and UX improvements.",
    skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS", "Responsive Design"],
  },
];

export const projects = [
  {
    title: "Indian Railway System",
    kind: "Full Stack",
    image: "/railway.jpg",
    description:
      "An IRCTC-inspired reservation system. Search trains, check availability and run a simulated booking flow, with JWT login.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
    link: "https://railway-management-three.vercel.app/",
  },
  {
    title: "HealthyLifestyle",
    kind: "Web Platform",
    image: "/healthy.jpg",
    description: "A health and wellness site built with Next.js. Live at healthylifestyle.co.in.",
    tech: ["Next.js", "React.js", "Tailwind CSS", "Microsoft Clarity"],
    link: "https://healthylifestyle.co.in",
  },
  {
    title: "Chicken Shop",
    kind: "Business Site",
    image: "/chicken.jpg",
    description: "A mobile-first site for a local business. React and Vite up front, Node, Express and MySQL behind it.",
    tech: ["React.js", "Vite", "Node.js", "Express.js", "MySQL"],
    link: "https://chicken-rouge.vercel.app/",
  },
  {
    title: "Online Learning Platform",
    kind: "Full Stack",
    image: null,
    description:
      "A private client build. Role-based login, course management, video and PDF uploads, and dashboards.",
    tech: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
    link: null,
  },
];
