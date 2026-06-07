export type ProjectTag = "automation" | "ai" | "backend" | "tools" | "oss" | "web" | "freelance";

export interface Project {
  slug: string;
  name: string;
  tags: ProjectTag[];
  stack: string[];
  description: string;
  detail: string;
  github: string;
  stars?: number;
  pypi?: string;
  playstore?: string;
  featured?: boolean;
  live?: string;
}

export const projects: Project[] = [
  // ── OSS ──────────────────────────────────────────────────────────────────
  {
    slug: "ascii-art",
    name: "ascii-art",
    tags: ["oss", "tools"],
    stack: ["C++"],
    description: "C++ library for rendering alphabets as ASCII art on the terminal. 94 stars, 142 forks.",
    detail:
      "Uses OOP concepts to build unique font renderers that display styled letters on the command line. Popular Hacktoberfest target — regularly receives first-time contributor PRs. Taught 100+ students to contribute via MLH workshops. Active through 2026 with 23 open issues.",
    github: "https://github.com/codewithnick/ascii-art",
    stars: 94,
    featured: true,
  },
  {
    slug: "searchenginepy",
    name: "searchenginepy",
    tags: ["backend", "tools", "oss"],
    stack: ["Python"],
    description: "Python library to query Google, Bing, DuckDuckGo, Brave. Published on PyPI. 21 stars.",
    detail:
      "Unified API across multiple search engines using Python requests and scraping. Supports result parsing, pagination, and proxy rotation. Published to PyPI. GitHub Actions CI/CD for PR testing. Active Hacktoberfest project.",
    github: "https://github.com/codewithnick/searchenginepy",
    stars: 21,
    pypi: "https://pypi.org/project/searchenginepy",
    featured: true,
  },

  // ── Freelance ─────────────────────────────────────────────────────────────
  {
    slug: "go-prompt",
    name: "GO PROMPT",
    tags: ["freelance", "web"],
    stack: ["HTML", "CSS", "JavaScript"],
    description: "Teleprompter web app for a UK client. Commercialised product. 50+ revision cycles.",
    detail:
      "Built for srclarke.com — a fully functional browser-based teleprompter using localStorage for script persistence. Went through 50+ revision cycles and was commercialised by the client. Under NDA. One of the most iterated freelance projects — demonstrates sustained client collaboration and production delivery.",
    github: "https://github.com/codewithnick",
  },
  {
    slug: "navkar-fittings",
    name: "Navkar Fittings & Co",
    tags: ["freelance", "web"],
    stack: ["PHP", "MySQL"],
    description: "Client website with CRUD product display and admin panel. Received Letter of Recommendation.",
    detail:
      "Business website for Navkar Fittings & Co with full product catalogue, admin CRUD panel, and SMTP mailing integration. Delivered on time; received a formal Letter of Recommendation from the client.",
    github: "https://github.com/codewithnick/navkar-fittings-and-co",
    stars: 2,
    live: "https://navkarfittings.com",
  },
  {
    slug: "google-scraping-bot",
    name: "Google Scraping Bot",
    tags: ["automation", "freelance"],
    stack: ["Python", "Selenium", "BeautifulSoup"],
    description: "Scrapes emails, phone numbers, and social media links from Google search results.",
    detail:
      "Headless browser automation that queries Google, extracts business contact info (emails, phones, social handles) using regex and BeautifulSoup. Built as a graduation/capstone automation project. Used by freelance clients for lead generation.",
    github: "https://github.com/codewithnick",
  },

  // ── Automation ────────────────────────────────────────────────────────────
  {
    slug: "detectadeal",
    name: "detectadeal",
    tags: ["automation", "backend"],
    stack: ["Python", "FastAPI", "PostgreSQL", "Playwright"],
    description: "Price tracker and deal detector. Monitors e-commerce listings and alerts on price drops.",
    detail:
      "Distributed scraping pipeline with async Python workers, PostgreSQL for price history, and a FastAPI endpoint for threshold alerts. Handles dynamic JS-rendered pages via Playwright. Configurable threshold rules per product. AI-powered semantic matching, push/email/Telegram notifications, price history charts.",
    github: "https://github.com/codewithnick/detectadeal",
    live: "https://detectadeal.me",
    playstore: "https://play.google.com/store/apps/details?id=com.detectadeal",
  },
  {
    slug: "igbot",
    name: "instagrambot",
    tags: ["automation", "freelance"],
    stack: ["Python", "Selenium", "Chromium"],
    description: "Instagram automation bot for scheduled headless interactions across multiple accounts. 7 stars.",
    detail:
      "Session-persistent headless Chromium automation with action throttling to avoid rate limits. Configurable schedule, action queuing, and failure recovery. Used across multiple client accounts during freelance years.",
    github: "https://github.com/codewithnick/instagrambot",
    stars: 7,
  },
  {
    slug: "zoom-transcriber",
    name: "Zoom Recording Transcriber",
    tags: ["automation", "tools"],
    stack: ["Python", "FFMPEG"],
    description: "Converts Zoom recorded meetings into searchable text notes using FFMPEG audio extraction.",
    detail:
      "Open-source tool that takes Zoom meeting recordings, strips audio via FFMPEG, and transcribes using speech-to-text. Outputs structured text notes per meeting. Useful for async teams — convert recordings to searchable transcripts automatically.",
    github: "https://github.com/codewithnick/zoom-recording-transcriber",
    stars: 1,
  },

  // ── AI / ML ───────────────────────────────────────────────────────────────
  {
    slug: "real-estate-prediction",
    name: "Real Estate Price Prediction",
    tags: ["ai", "backend"],
    stack: ["Python", "Django", "GCP", "Nginx"],
    description: "ML model predicting property prices by location. Deployed on GCP with Nginx reverse proxy.",
    detail:
      "Group project using Django as the web layer over an ML regression model. Deployed on Google Cloud Platform with Nginx as reverse proxy. Participated in AMD × Google Cloud Hackathon. Demonstrates end-to-end ML deployment — training, serving, and production infrastructure.",
    github: "https://github.com/codewithnick/real-estate-hackathon",
  },
  {
    slug: "attendance",
    name: "Attendance Management",
    tags: ["ai", "automation"],
    stack: ["Java", "JSP", "MySQL"],
    description: "College attendance tracking system with multi-role access and reporting. 7 stars, 8 forks.",
    detail:
      "Java/JSP application with admin, teacher, and student roles. Attendance marking, report generation, and CSV export. Designed the system architecture and mentored peers through implementation. College group project at NIT Jamshedpur.",
    github: "https://github.com/codewithnick/attendance-management-system",
    stars: 7,
  },

  // ── Backend ───────────────────────────────────────────────────────────────
  {
    slug: "addmie",
    name: "ADDMIE",
    tags: ["backend", "web"],
    stack: ["Node.js", "Express", "MongoDB", "EJS"],
    description: "Academic document and data management system for NIT Jamshedpur. Startup India Hackathon 2019.",
    detail:
      "Full-stack Node/Express application for NIT Jamshedpur department. Role-based access control, document upload and versioning, automated report generation. Participated in Startup India Hackathon 2019.",
    github: "https://github.com/codewithnick/Addmie",
    live: "https://addmie.onrender.com",
  },

  // ── Tools / Games ─────────────────────────────────────────────────────────
  {
    slug: "spaceshooter",
    name: "SpaceShooter",
    tags: ["tools"],
    stack: ["Python", "Pygame"],
    description: "2D arcade space shooter with waves, scoring, and power-ups.",
    detail:
      "Entity-component architecture in Pygame. Procedural wave generation, collision detection, particle effects, and a high-score system. Exploration of game loop mechanics and state management.",
    github: "https://github.com/codewithnick/space-shooter-v1",
    stars: 2,
  },
  {
    slug: "sudoku-solver",
    name: "Sudoku Solver",
    tags: ["tools"],
    stack: ["C++"],
    description: "Sudoku solver using backtracking algorithm with visual terminal output.",
    detail:
      "Implements constraint propagation and backtracking search to solve any valid Sudoku puzzle. Terminal-rendered board with step-by-step solution display. Built to explore algorithmic problem solving in C++.",
    github: "https://github.com/codewithnick/sudoku-solver-v2.0",
    stars: 1,
  },
];

export const ALL_TAGS: { label: string; value: ProjectTag | "all" }[] = [
  { label: "All", value: "all" },
  { label: "OSS", value: "oss" },
  { label: "Freelance", value: "freelance" },
  { label: "Automation", value: "automation" },
  { label: "AI / ML", value: "ai" },
  { label: "Backend", value: "backend" },
  { label: "Web", value: "web" },
  { label: "Tools", value: "tools" },
];
