"use client";

import { motion } from "framer-motion";

const jobs = [
  {
    company: "BrowserStack",
    role: "Software Engineer — Automation & AI",
    period: "2022 — Present",
    location: "Mumbai, India (Remote)",
    bullets: [
      "Build and maintain large-scale test automation infrastructure used by 50K+ developers globally",
      "Work on agentic systems for AI-driven test generation and self-healing selectors",
      "Kubernetes-based microservices, Python/TypeScript backend, Jenkins CI pipelines",
      "Led migration of legacy test runner to distributed k8s job scheduler — 3× throughput improvement",
    ],
  },
];

const freelance = [
  {
    label: "Web Automation & Scraping",
    detail: "Built headless browser automation pipelines for e-commerce price tracking, lead generation, and data extraction. Clients across India, US, UK via Upwork and direct contracts.",
    stack: ["Python", "Selenium", "Playwright", "BeautifulSoup"],
  },
  {
    label: "Backend APIs",
    detail: "REST APIs for SaaS startups — user auth, payment integration, admin dashboards. Django and FastAPI.",
    stack: ["Django", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    label: "Instagram / Social Automation",
    detail: "Growth automation bots for clients managing multiple brand accounts. Scheduling, interaction automation, analytics reporting.",
    stack: ["Python", "Selenium", "Chromium"],
  },
  {
    label: "Data Pipelines",
    detail: "ETL pipelines for small analytics teams — scrape, clean, transform, load to dashboards.",
    stack: ["Python", "Pandas", "SQLite", "Google Sheets API"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="px-6 py-12 max-w-2xl mx-auto space-y-14">
      {/* Full-time */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-7">
          Experience
        </h2>
        <div className="space-y-8">
          {jobs.map((job) => (
            <div key={job.company}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                <div>
                  <span className="text-[#e8e8e8] font-medium tracking-[-0.02em]">{job.company}</span>
                  <span className="text-[#666] text-sm"> · {job.role}</span>
                </div>
                <span className="text-xs text-[#555] font-mono shrink-0">{job.period}</span>
              </div>
              <p className="text-[10px] text-[#444] font-mono mb-3">{job.location}</p>
              <ul className="space-y-1.5">
                {job.bullets.map((b, i) => (
                  <li key={i} className="text-[14px] text-[#888] flex gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#333] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Freelance */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-2">
          Freelance
        </h2>
        <p className="text-[13px] text-[#555] mb-6 font-mono">2018 — 2022 · remote clients</p>
        <div className="space-y-4">
          {freelance.map((f) => (
            <div key={f.label} className="border-l border-[#222] pl-4">
              <p className="text-[14px] text-[#ccc] font-medium tracking-[-0.01em] mb-1">{f.label}</p>
              <p className="text-[13px] text-[#777] leading-relaxed mb-2">{f.detail}</p>
              <div className="flex flex-wrap gap-1.5">
                {f.stack.map((t) => (
                  <span key={t} className="text-[10px] font-mono text-[#555] border border-[#222] rounded px-1.5 py-0.5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
