"use client";

import { motion } from "framer-motion";

const ease: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.07, ease },
  }),
};

const experience = [
  {
    company: "BrowserStack",
    role: "Software Engineer — Automation & AI",
    period: "2022 — Present",
    location: "Mumbai, India (Remote)",
    bullets: [
      "Build and maintain large-scale test automation infrastructure for Live and AppLive — used by 50K+ developers globally.",
      "Work on agentic systems: AI-driven test generation, self-healing selectors, QA ops debug agent (Claude Code subagents).",
      "Kubernetes (EKS) microservices, Python/TypeScript backend, Jenkins CI — 92+ jobs across Live, AppLive, QA.",
      "Led migration of legacy test runner to distributed k8s job scheduler — 3× throughput improvement.",
      "Driving regression stability initiatives: sub-5-min regression, warm pool device testing, terminal service optimisation.",
      "Built internal MCP tooling: Jenkins MCP, QA Ops MCP, QA Components MCP.",
      "Authored internal mobile test apps (Kotlin/Swift) for proxy-flow and OS-version matrix testing across 10+ device targets.",
    ],
  },
];

const freelance = [
  {
    title: "Web Automation & Scraping",
    detail:
      "Headless browser pipelines for e-commerce, lead gen, and data extraction. Clients across India, US, UK.",
    stack: ["Python", "Selenium", "Playwright", "BeautifulSoup"],
  },
  {
    title: "Backend APIs",
    detail: "REST APIs for SaaS startups — auth, payments, admin dashboards.",
    stack: ["Django", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    title: "Instagram / Social Automation",
    detail: "Growth automation bots for brand accounts.",
    stack: ["Python", "Selenium", "Chromium"],
  },
  {
    title: "Data Pipelines",
    detail: "ETL pipelines for analytics teams.",
    stack: ["Python", "Pandas", "SQLite", "Google Sheets API"],
  },
];

export default function ExperiencePage() {
  return (
    <main className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      {/* Full-time */}
      <section className="mb-16">
        <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-10 slide-enter slide-enter-1">
          Experience
        </p>
        {experience.map((job, i) => (
          <motion.div
            key={job.company}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
              <div>
                <span className="text-[#e8e8e8] font-medium text-[15px] tracking-[-0.02em]">
                  {job.company}
                </span>
                <span className="text-[#333] mx-2 text-sm">·</span>
                <span className="text-[#a1a1aa] text-[14px] tracking-[-0.01em]">{job.role}</span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[11px] font-mono text-[#52525b]">{job.period}</span>
                <span className="text-[#333] mx-1.5 text-[11px]">·</span>
                <span className="text-[11px] font-mono text-[#333]">{job.location}</span>
              </div>
            </div>
            <ul className="space-y-2 border-l border-[rgba(255,255,255,0.06)] pl-4 ml-0.5">
              {job.bullets.map((b, bi) => (
                <li key={bi} className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </section>

      <div className="border-t border-[rgba(255,255,255,0.06)] mb-16" />

      {/* Freelance */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
          <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em]">
            Freelance
          </p>
          <span className="text-[11px] font-mono text-[#333]">2019 — 2022 · remote clients</span>
        </div>
        <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em] mb-6">
          30+ global clients · $5k+ revenue · 5-star ratings on PPH, Fiverr, Code Clerks. Built a commercialised teleprompter app for a UK client (50+ revisions, under NDA).
        </p>
        <div className="space-y-3">
          {freelance.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i + 2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] hover:border-[rgba(255,255,255,0.14)] transition-colors"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
            >
              <p className="text-[#e8e8e8] text-[14px] font-medium tracking-[-0.02em] mb-1.5">
                {item.title}
              </p>
              <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em] mb-3">
                {item.detail}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded px-1.5 py-0.5"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
