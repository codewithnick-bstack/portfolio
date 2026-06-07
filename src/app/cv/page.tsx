"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

export default function CVPage() {
  useEffect(() => {
    document.title = "Nikhil Singh — CV";
  }, []);

  return (
    <>
      <div className="print:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 bg-[#0a0a0a] border-b border-[rgba(255,255,255,0.06)]">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#52525b] hover:text-[#22d3ee] transition-colors">
          <ArrowLeft size={12} /> Back
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/resume" className="text-[12px] font-mono text-[#52525b] hover:text-[#a1a1aa] transition-colors">
            ← Resume (1-page)
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded-lg px-3 py-1.5 hover:text-[#22d3ee] hover:border-[#22d3ee]/30 transition-all"
          >
            <Download size={12} /> Download PDF
          </button>
        </div>
      </div>

      <main className="cv-page max-w-[820px] mx-auto px-10 pt-20 pb-16 print:pt-0 print:px-0">

        <header className="mb-8 pb-6 border-b border-[rgba(255,255,255,0.08)] print:border-[#ccc]">
          <h1 className="text-[30px] font-semibold text-[#e8e8e8] print:text-black tracking-[-0.04em] mb-1">Nikhil Singh</h1>
          <p className="text-[15px] text-[#a1a1aa] print:text-[#444] tracking-[-0.01em] mb-4">Software Engineer — Automation &amp; AI Infrastructure</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-[12px] font-mono text-[#52525b]">
            <a href="mailto:nikhilsingh526452@gmail.com">nikhilsingh526452@gmail.com</a>
            <a href="https://github.com/codewithnick" target="_blank" rel="noopener noreferrer">github.com/codewithnick</a>
            <a href="https://linkedin.com/in/codewithnick" target="_blank" rel="noopener noreferrer">linkedin.com/in/codewithnick</a>
            <a href="https://stackoverflow.com/users/13520358/nikhil-singh" target="_blank" rel="noopener noreferrer">stackoverflow.com/u/13520358</a>
            <span>Mumbai, India · Remote</span>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="cv-section-heading">Profile</h2>
          <p className="text-[13.5px] text-[#a1a1aa] print:text-[#333] leading-relaxed">
            Software engineer with 4+ years of production experience building automation infrastructure, AI-driven tooling, and backend systems.
            Currently at <a href="https://browserstack.com" target="_blank" rel="noopener noreferrer">BrowserStack</a> working on test automation pipelines used by 50K+ developers globally and agentic QA systems.
            Previously 3+ years of freelance automation across 30+ global clients.
            148+ GitHub stars, 188+ forks. Hacktoberfest maintainer 2023 &amp; 2024.
            HackerRank 5★, LeetCode 1650, Codeforces 1304.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="cv-section-heading">Technical Skills</h2>
          <div className="space-y-2">
            {([
              { label: "Languages", value: "Python, TypeScript, JavaScript, C++, Java, PHP, Kotlin, Swift, Shell" },
              { label: "Backend", value: "FastAPI, Django, Node.js, Express, PostgreSQL, MongoDB, Redis, MySQL" },
              { label: "Infra & DevOps", value: "Kubernetes (EKS), Jenkins, Docker, GCP, Nginx, GitHub Actions" },
              { label: "Automation", value: "Selenium, Playwright, BeautifulSoup, FFMPEG, Puppeteer, Chromium headless" },
              { label: "AI / Agents", value: "Claude Code subagents, MCP server development, LLM tool-use, self-healing selectors" },
              { label: "Mobile", value: "Kotlin (Android), Swift (iOS)" },
              { label: "Other", value: "Next.js, Tailwind CSS, Framer Motion, EJS, JSP, Pygame" },
            ] as const).map((s) => (
              <div key={s.label} className="flex gap-3 text-[12.5px]">
                <span className="font-mono text-[#52525b] print:text-[#777] w-28 shrink-0 pt-0.5">{s.label}</span>
                <span className="text-[#a1a1aa] print:text-[#333] leading-relaxed">{s.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="cv-section-heading">Experience</h2>

          <div className="mb-7">
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <a href="https://browserstack.com" target="_blank" rel="noopener noreferrer" className="text-[14px] font-semibold text-[#e8e8e8] print:text-black">BrowserStack</a>
                <span className="cv-dot" />
                <span className="text-[13px] text-[#a1a1aa] print:text-[#555]">Software Engineer — Automation &amp; AI</span>
              </div>
              <span className="text-[11px] font-mono text-[#52525b] print:text-[#777] shrink-0">2022 — Present · Mumbai (Remote)</span>
            </div>
            <ul className="cv-list">
              <li>Build and maintain large-scale test automation infrastructure for Live (browser testing) and AppLive (device testing) — 50K+ developers globally.</li>
              <li>Agentic systems: AI-driven test generation, self-healing selector engine, QA ops debug agent with Claude Code subagents.</li>
              <li>Kubernetes (EKS) microservices, Python/TypeScript backend, Jenkins CI — 92+ jobs across Live, AppLive, QA.</li>
              <li>Led migration of legacy test runner to distributed k8s job scheduler — 3× throughput improvement.</li>
              <li>Regression stability: sub-5-min suites, warm pool device testing, terminal service optimisation.</li>
              <li>Built internal MCP tooling: Jenkins MCP, QA Ops MCP, QA Components MCP.</li>
              <li>Authored internal mobile test apps (Kotlin/Swift) for proxy-flow and OS-version matrix testing across 10+ device targets.</li>
            </ul>
          </div>

          <div>
            <div className="flex items-start justify-between gap-2 mb-1">
              <div>
                <span className="text-[14px] font-semibold text-[#e8e8e8] print:text-black">Freelance</span>
                <span className="cv-dot" />
                <span className="text-[13px] text-[#a1a1aa] print:text-[#555]">Web Automation, APIs, Scraping, Full-stack</span>
              </div>
              <span className="text-[11px] font-mono text-[#52525b] print:text-[#777] shrink-0">2019 — 2022 · Remote</span>
            </div>
            <p className="text-[12.5px] text-[#52525b] print:text-[#666] mb-2">
              30+ global clients · $5k+ revenue · 5-star ratings on{" "}
              <a href="https://www.peopleperhour.com" target="_blank" rel="noopener noreferrer">PeoplePerHour</a>,{" "}
              <a href="https://www.fiverr.com" target="_blank" rel="noopener noreferrer">Fiverr</a>, Code Clerks
            </p>
            <ul className="cv-list">
              <li>GO PROMPT — commercialised browser-based teleprompter for UK client. 50+ revisions, localStorage persistence (NDA).</li>
              <li><a href="https://navkarfittings.com" target="_blank" rel="noopener noreferrer">Navkar Fittings &amp; Co</a> — PHP/MySQL business site, admin panel, SMTP mailing. Letter of Recommendation received.</li>
              <li>Google Scraping Bot — Selenium + BeautifulSoup lead extraction pipeline (emails, phones, social handles).</li>
              <li><a href="https://github.com/codewithnick/instagrambot" target="_blank" rel="noopener noreferrer">instagrambot</a> — session-persistent headless Chromium automation for multi-account clients. 7★</li>
              <li>Multiple REST API projects: auth, payments, admin dashboards (Django/FastAPI/PostgreSQL).</li>
              <li>ETL pipelines: Pandas transforms, Google Sheets API, scheduled workers.</li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="cv-section-heading">Projects</h2>
          <div className="space-y-4">
            {([
              {
                name: "ascii-art",
                href: "https://github.com/codewithnick/ascii-art",
                stack: "C++",
                meta: "94★ · 142⎇ · Hacktoberfest Maintainer 2023 & 2024",
                desc: "C++ library for terminal ASCII art fonts. Hacktoberfest staple — taught 100+ students via MLH.",
              },
              {
                name: "searchenginepy",
                href: "https://pypi.org/project/searchenginepy",
                stack: "Python",
                meta: "21★ · PyPI",
                desc: "Unified Python API for Google, Bing, DuckDuckGo, Brave. GitHub Actions CI/CD for all PRs.",
              },
              {
                name: "detectadeal",
                href: "https://github.com/codewithnick/detectadeal",
                stack: "Python · FastAPI · PostgreSQL · Playwright",
                meta: "Play Store · detectadeal.me",
                desc: "Distributed price tracker. Async workers, PostgreSQL price history, configurable alerts. AI semantic matching, push/Telegram notifications. Live on Play Store.",
              },
              {
                name: "ADDMIE",
                href: "https://github.com/codewithnick/Addmie",
                stack: "Node.js · MongoDB",
                meta: "Startup India Hackathon 2019",
                desc: "Academic document management for NIT Jamshedpur. RBAC, document versioning, report generation.",
              },
              {
                name: "Real Estate Price Prediction",
                href: "https://github.com/codewithnick",
                stack: "Django · GCP · Nginx",
                meta: "AMD × Google Cloud Hackathon",
                desc: "ML regression model on GCP with Nginx reverse proxy.",
              },
              {
                name: "Zoom Recording Transcriber",
                href: "https://github.com/codewithnick/zoom-recording-transcriber",
                stack: "Python · FFMPEG",
                meta: "Open Source · 1★",
                desc: "Converts Zoom recordings to searchable text via FFMPEG audio extraction.",
              },
              {
                name: "Attendance Management System",
                href: "https://github.com/codewithnick/attendance-management-system",
                stack: "Java · JSP · MySQL",
                meta: "7★ · 8⎇",
                desc: "Multi-role attendance tracking with report generation and CSV export.",
              },
              {
                name: "Navkar Fittings & Co",
                href: "https://github.com/codewithnick/navkar-fittings-and-co",
                stack: "PHP · MySQL",
                meta: "Client work · Letter of Recommendation",
                desc: "Business site with product catalogue, CRUD admin panel, SMTP mailing.",
              },
            ] as const).map((p) => (
              <div key={p.name}>
                <div className="flex items-baseline gap-2 mb-0.5 flex-wrap">
                  <a href={p.href} target="_blank" rel="noopener noreferrer"
                    className="text-[13.5px] font-semibold text-[#e8e8e8] print:text-black">
                    {p.name}
                  </a>
                  <span className="text-[11px] font-mono text-[#52525b] print:text-[#777]">{p.stack}</span>
                  <span className="text-[11px] font-mono text-[#22d3ee] print:text-[#0099bb]">{p.meta}</span>
                </div>
                <p className="text-[12.5px] text-[#52525b] print:text-[#555] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="cv-section-heading">Education</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-0.5">
                <a href="https://nitjsr.ac.in" target="_blank" rel="noopener noreferrer"
                  className="text-[13.5px] font-semibold text-[#e8e8e8] print:text-black">
                  NIT Jamshedpur
                </a>
                <span className="text-[11px] font-mono text-[#52525b] print:text-[#777]">2019 – 2022</span>
              </div>
              <p className="text-[12.5px] text-[#a1a1aa] print:text-[#444] mb-1">Master of Computer Applications · CGPA 8.10</p>
              <ul className="cv-list">
                <li>Training &amp; Placement Coordinator — 113 students trained, 4+ company partnerships.</li>
                <li>Head of Operations &amp; Web Head, E-Cell — 3-day Business Conclave (110-person team, 2000+ footfall).</li>
                <li>AIR 7 at <a href="https://codewalkerz.in" target="_blank" rel="noopener noreferrer">Codewalkerz 2023</a> — all-India (2000+ registrations).</li>
              </ul>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-0.5">
                <span className="text-[13.5px] font-semibold text-[#e8e8e8] print:text-black">Bhartiya Vidya Bhavan&apos;s</span>
                <span className="text-[11px] font-mono text-[#52525b] print:text-[#777]">2016 – 2019</span>
              </div>
              <p className="text-[12.5px] text-[#a1a1aa] print:text-[#444] mb-1">B.Sc. Computer Science · CGPA 9.63 — top of cohort</p>
              <ul className="cv-list">
                <li>1st place C debugging (Patkar College Mumbai) · 3rd place C coding (MVCEC).</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="cv-section-heading">Achievements &amp; Competitive Programming</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-[12.5px]">
            {([
              { label: "AIR 7", href: null, detail: "Codewalkerz 2023 — all-India (2000+ registrations)" },
              { label: "HackerRank 5★", href: "https://www.hackerrank.com/codewithnick", detail: "C++ & Problem Solving" },
              { label: "LeetCode 1650", href: "https://leetcode.com/codewithnick", detail: "Rating" },
              { label: "Codeforces 1304", href: "https://codeforces.com/profile/code.with.nick", detail: "Pupil (max)" },
              { label: "Stack Overflow", href: "https://stackoverflow.com/users/13520358/nikhil-singh", detail: "367 rep · 23k reached · 3 silver / 18 bronze" },
              { label: "Hacktoberfest", href: "https://github.com/codewithnick/ascii-art", detail: "Maintainer 2023 & 2024" },
              { label: "1st — C Debugging", href: null, detail: "Patkar College Mumbai, 2019" },
              { label: "2nd — Java Coding", href: null, detail: "All-Mumbai, MVCEC, 2022" },
              { label: "AMD × GCP Hackathon", href: null, detail: "Real estate price prediction" },
              { label: "Startup India 2019", href: null, detail: "ADDMIE academic system" },
            ] as const).map((a) => (
              <div key={a.label} className="flex gap-2">
                {a.href ? (
                  <a href={a.href} target="_blank" rel="noopener noreferrer"
                    className="font-mono font-medium text-[#a1a1aa] print:text-black shrink-0">
                    {a.label}
                  </a>
                ) : (
                  <span className="font-mono font-medium text-[#a1a1aa] print:text-black shrink-0">{a.label}</span>
                )}
                <span className="text-[#52525b] print:text-[#555]">— {a.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="cv-section-heading">Open Source</h2>
          <ul className="cv-list">
            <li>148+ GitHub stars · 188+ forks · 2,400+ private contributions (2025–26). <a href="https://github.com/codewithnick" target="_blank" rel="noopener noreferrer">github.com/codewithnick</a></li>
            <li><a href="https://github.com/codewithnick/ascii-art" target="_blank" rel="noopener noreferrer">ascii-art</a> — Hacktoberfest maintainer 2023 &amp; 2024; MLH contribution workshops for 100+ students.</li>
            <li><a href="https://pypi.org/project/searchenginepy" target="_blank" rel="noopener noreferrer">searchenginepy</a> — published on PyPI; GitHub Actions CI/CD.</li>
          </ul>
        </section>

        <section>
          <h2 className="cv-section-heading">Certifications</h2>
          <ul className="cv-list">
            <li>Ethical Hacking &amp; Mobile Hacking Workshop — CyberX Securities, Atharva College (2017)</li>
            <li>SQL Fundamentals — <a href="https://www.sololearn.com" target="_blank" rel="noopener noreferrer">SoloLearn</a> (Jul 2019)</li>
            <li>JavaScript Fundamentals — <a href="https://grasshopper.app" target="_blank" rel="noopener noreferrer">Grasshopper (Google)</a> (Nov 2019)</li>
            <li>Programming Fundamentals — <a href="https://www.programming-hero.com" target="_blank" rel="noopener noreferrer">Programming Hero</a></li>
            <li>TechGig Open Coding Round — Certificate of Excellence (Jun 2020)</li>
          </ul>
        </section>

      </main>
    </>
  );
}
