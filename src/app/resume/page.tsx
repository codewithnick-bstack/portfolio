"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";

export default function ResumePage() {
  useEffect(() => {
    document.title = "Nikhil Singh — Resume";
  }, []);

  return (
    <>
      <div className="print:hidden fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 bg-[#0a0a0a] border-b border-[rgba(255,255,255,0.06)]">
        <Link href="/" className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#52525b] hover:text-[#22d3ee] transition-colors">
          <ArrowLeft size={12} /> Back
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/cv" className="text-[12px] font-mono text-[#52525b] hover:text-[#a1a1aa] transition-colors">
            Full CV →
          </Link>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded-lg px-3 py-1.5 hover:text-[#22d3ee] hover:border-[#22d3ee]/30 transition-all"
          >
            <Download size={12} /> Download PDF
          </button>
        </div>
      </div>

      <main className="resume-page max-w-[780px] mx-auto px-10 pt-20 pb-12 print:pt-0 print:px-0">

        <header className="mb-7 pb-5 border-b border-[rgba(255,255,255,0.08)] print:border-[#ccc]">
          <h1 className="text-[28px] font-semibold text-[#e8e8e8] print:text-black tracking-[-0.04em] mb-1">Nikhil Singh</h1>
          <p className="text-[14px] text-[#a1a1aa] print:text-[#444] tracking-[-0.01em] mb-3">Software Engineer — Automation &amp; AI</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-[12px] font-mono text-[#52525b]">
            <a href="mailto:nikhilsingh526452@gmail.com">nikhilsingh526452@gmail.com</a>
            <a href="https://github.com/codewithnick" target="_blank" rel="noopener noreferrer">github.com/codewithnick</a>
            <a href="https://linkedin.com/in/codewithnick" target="_blank" rel="noopener noreferrer">linkedin.com/in/codewithnick</a>
            <a href="https://stackoverflow.com/users/13520358/nikhil-singh" target="_blank" rel="noopener noreferrer">stackoverflow.com/u/13520358</a>
          </div>
        </header>

        <section className="mb-6">
          <p className="text-[13px] text-[#a1a1aa] print:text-[#333] leading-relaxed">
            Software engineer with 4+ years building automation infrastructure, AI-driven tooling, and backend systems.
            Currently at <a href="https://browserstack.com" target="_blank" rel="noopener noreferrer">BrowserStack</a> working on testing infrastructure used by 50K+ developers and agentic QA systems.
            148+ GitHub stars across open-source projects. 30+ global freelance clients.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="resume-section-heading">Experience</h2>

          <div className="mb-5">
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <div>
                <span className="text-[14px] font-semibold text-[#e8e8e8] print:text-black">BrowserStack</span>
                <span className="text-[#333] mx-2">·</span>
                <span className="text-[13px] text-[#a1a1aa] print:text-[#555]">Software Engineer — Automation &amp; AI</span>
              </div>
              <span className="text-[11px] font-mono text-[#52525b] print:text-[#777] shrink-0">2022 — Present</span>
            </div>
            <ul className="resume-list">
              <li>Large-scale test automation infrastructure for Live and AppLive — 50K+ developers globally.</li>
              <li>Agentic systems: AI test generation, self-healing selectors, QA debug agent (Claude Code subagents).</li>
              <li>Kubernetes (EKS), Python/TypeScript, Jenkins CI — 92+ jobs across Live, AppLive, QA.</li>
              <li>Led legacy test runner → distributed k8s job scheduler migration — 3× throughput improvement.</li>
              <li>Built internal MCP tooling: Jenkins MCP, QA Ops MCP, QA Components MCP.</li>
              <li>Internal mobile test apps in Kotlin/Swift for proxy-flow and OS-matrix testing.</li>
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <div>
                <span className="text-[14px] font-semibold text-[#e8e8e8] print:text-black">Freelance</span>
                <span className="text-[#333] mx-2">·</span>
                <span className="text-[13px] text-[#a1a1aa] print:text-[#555]">Web Automation, APIs, Scraping</span>
              </div>
              <span className="text-[11px] font-mono text-[#52525b] print:text-[#777] shrink-0">2019 — 2022</span>
            </div>
            <ul className="resume-list">
              <li>30+ global clients · $5k+ revenue · 5-star ratings on PPH, Fiverr, Code Clerks.</li>
              <li>Commercialised teleprompter web app for UK client (50+ revisions, NDA).</li>
              <li>Client website for Navkar Fittings &amp; Co — received Letter of Recommendation.</li>
            </ul>
          </div>
        </section>

        <section className="mb-6">
          <h2 className="resume-section-heading">Projects</h2>
          <div className="space-y-2.5">
            {([
              {
                name: "ascii-art",
                href: "https://github.com/codewithnick/ascii-art",
                stack: "C++",
                desc: "C++ terminal ASCII art library. 94★ 142⎇ — Hacktoberfest maintainer 2023 & 2024. MLH workshops for 100+ students.",
              },
              {
                name: "searchenginepy",
                href: "https://pypi.org/project/searchenginepy",
                stack: "Python",
                desc: "PyPI library unifying Google, Bing, DuckDuckGo, Brave. 21★ GitHub Actions CI/CD.",
              },
              {
                name: "detectadeal",
                href: "https://github.com/codewithnick/detectadeal",
                stack: "Python · FastAPI · PostgreSQL · Playwright",
                desc: "Price tracker + deal detector. Async pipeline, AI semantic matching, push/Telegram alerts. Live on Play Store.",
              },
              {
                name: "ADDMIE",
                href: "https://github.com/codewithnick/Addmie",
                stack: "Node.js · MongoDB",
                desc: "Academic document management for NIT Jamshedpur. Startup India Hackathon 2019.",
              },
              {
                name: "Real Estate Price Prediction",
                href: "https://github.com/codewithnick",
                stack: "Django · GCP · Nginx",
                desc: "ML regression model on GCP. AMD × Google Cloud Hackathon.",
              },
            ] as const).map((p) => (
              <div key={p.name}>
                <span className="text-[13px] font-semibold text-[#e8e8e8] print:text-black">
                  <a href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a>
                </span>
                <span className="text-[#333] mx-2">·</span>
                <span className="text-[11px] font-mono text-[#52525b] print:text-[#777]">{p.stack}</span>
                <p className="text-[12px] text-[#52525b] print:text-[#555] leading-relaxed mt-0.5">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="resume-section-heading">Skills</h2>
          <div className="space-y-1.5">
            {([
              { label: "Languages", value: "Python, TypeScript, JavaScript, C++, Java, PHP, Kotlin, Swift" },
              { label: "Backend", value: "FastAPI, Django, Node.js, Express, PostgreSQL, MongoDB, Redis" },
              { label: "Infra", value: "Kubernetes (EKS), Jenkins, Docker, GCP, Nginx" },
              { label: "Automation", value: "Selenium, Playwright, BeautifulSoup, FFMPEG" },
              { label: "AI / Agents", value: "Claude Code subagents, MCP tooling, LLM integration, self-healing selectors" },
            ] as const).map((s) => (
              <div key={s.label} className="flex gap-2 text-[12px]">
                <span className="font-mono text-[#52525b] print:text-[#777] w-24 shrink-0">{s.label}</span>
                <span className="text-[#a1a1aa] print:text-[#333]">{s.value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="resume-section-heading">Education</h2>
          <div className="space-y-3">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-[#e8e8e8] print:text-black">
                  <a href="https://nitjsr.ac.in" target="_blank" rel="noopener noreferrer">NIT Jamshedpur</a>
                </span>
                <span className="text-[11px] font-mono text-[#52525b] print:text-[#777]">2019 – 2022</span>
              </div>
              <p className="text-[12px] text-[#a1a1aa] print:text-[#555]">Master of Computer Applications · CGPA 8.10</p>
              <p className="text-[12px] text-[#52525b] print:text-[#777]">T&amp;P Coordinator (113 students) · E-Cell Head of Ops (2000+ footfall)</p>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-[#e8e8e8] print:text-black">Bhartiya Vidya Bhavan&apos;s</span>
                <span className="text-[11px] font-mono text-[#52525b] print:text-[#777]">2016 – 2019</span>
              </div>
              <p className="text-[12px] text-[#a1a1aa] print:text-[#555]">B.Sc. Computer Science · CGPA 9.63</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="resume-section-heading">Achievements</h2>
          <ul className="resume-list">
            <li>AIR 7 — <a href="https://codewalkerz.in" target="_blank" rel="noopener noreferrer">Codewalkerz 2023</a>, all-India coding event (2000+ registrations).</li>
            <li><a href="https://www.hackerrank.com/codewithnick" target="_blank" rel="noopener noreferrer">HackerRank 5★</a> C++ &amp; Problem Solving · <a href="https://leetcode.com/codewithnick" target="_blank" rel="noopener noreferrer">LeetCode 1650</a> · <a href="https://codeforces.com/profile/code.with.nick" target="_blank" rel="noopener noreferrer">Codeforces 1304</a>.</li>
            <li><a href="https://stackoverflow.com/users/13520358/nikhil-singh" target="_blank" rel="noopener noreferrer">Stack Overflow</a>: 367 rep · 23k people reached · 3 silver / 18 bronze.</li>
            <li>Hacktoberfest Maintainer 2023 &amp; 2024 (<a href="https://github.com/codewithnick/ascii-art" target="_blank" rel="noopener noreferrer">ascii-art</a>).</li>
            <li>SQL Fundamentals (SoloLearn) · JavaScript Fundamentals (Grasshopper/Google) · TechGig Certificate of Excellence.</li>
          </ul>
        </section>

      </main>
    </>
  );
}
