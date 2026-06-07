"use client";

import { motion } from "framer-motion";
import { Star, GitFork, Trophy, Shield, Code2, Flame, Target } from "lucide-react";

const ease: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease },
  }),
};

const stats = [
  { label: "GitHub Stars", value: "148+" },
  { label: "GitHub Forks", value: "188+" },
  { label: "Freelance Clients", value: "30+" },
  { label: "Private Contributions (2025–26)", value: "2,400+" },
];

const ossProjects = [
  {
    name: "ascii-art",
    description: "C++ library for terminal ASCII art fonts. Hacktoberfest staple — taught 100+ students to contribute via MLH workshops.",
    stars: 94,
    forks: 142,
    lang: "C++",
    href: "https://github.com/codewithnick/ascii-art",
    badge: "Maintainer 2023 & 2024",
  },
  {
    name: "searchenginepy",
    description: "Python library to query Google, Bing, DuckDuckGo, Brave. Published on PyPI. GitHub Actions CI/CD for PR testing.",
    stars: 21,
    forks: 10,
    lang: "Python",
    href: "https://github.com/codewithnick/searchenginepy",
    pypi: "https://pypi.org/project/searchenginepy",
    badge: null,
  },
  {
    name: "instagrambot",
    description: "Headless Chromium Instagram automation. 7 stars, 5 forks.",
    stars: 7,
    forks: 5,
    lang: "Python",
    href: "https://github.com/codewithnick/instagrambot",
    badge: null,
  },
];

const competitions = [
  {
    place: "AIR 7",
    name: "Codewalkerz 2023",
    detail: "All-India Mega Coding Event — 2000+ registrations. Led the website development for the event.",
    icon: Trophy,
    highlight: true,
  },
  {
    place: "1st",
    name: "C Debugging — Patkar College Mumbai",
    detail: "First place in C language debugging competition, 2019.",
    icon: Trophy,
    highlight: false,
  },
  {
    place: "2nd",
    name: "Java Coding — All-Mumbai, MVCEC",
    detail: "Second place in all-Mumbai Java coding competition, 2022.",
    icon: Trophy,
    highlight: false,
  },
  {
    place: "3rd",
    name: "C Coding — MVCEC",
    detail: "Third place in C coding competition, 2019.",
    icon: Trophy,
    highlight: false,
  },
];

const hackathons = [
  {
    name: "AMD × Google Cloud Hackathon",
    detail: "Real estate price prediction with Django + GCP. Deployed with Nginx reverse proxy.",
    icon: Code2,
  },
  {
    name: "Startup India Hackathon",
    detail: "Built ADDMIE — academic document management system. 2019.",
    icon: Code2,
  },
  {
    name: "MLH (Major League Hacking)",
    detail: "Participated in MLH hackathon. Ran open-source contribution workshops for ascii-art.",
    icon: Trophy,
  },
  {
    name: "Code Kaze",
    detail: "Competed in Code Kaze coding event.",
    icon: Code2,
  },
  {
    name: "Bright Immaculate — National IT Quiz",
    detail: "National Level IT Quiz Competition organised by Pillai HOC College of Arts, Science and Commerce, Rasayani.",
    icon: Trophy,
  },
];

const cpRatings = [
  { platform: "HackerRank", value: "5-star", detail: "C++ & Problem Solving", href: "https://www.hackerrank.com/codewithnick" },
  { platform: "LeetCode", value: "1650", detail: "Rating", href: "https://leetcode.com/codewithnick" },
  { platform: "Codeforces", value: "1304", detail: "Pupil (max)", href: "https://codeforces.com/profile/code.with.nick" },
  { platform: "Hacktoberfest", value: "Maintainer", detail: "2023 & 2024", href: "https://github.com/codewithnick/ascii-art" },
];

const soStats = {
  rep: "367",
  reached: "23k",
  answers: 18,
  questions: 24,
  silver: 3,
  bronze: 18,
  href: "https://stackoverflow.com/users/13520358/nikhil-singh",
};

const certifications = [
  { name: "Ethical Hacking & Mobile Hacking Workshop", issuer: "CyberX Securities · Atharva College", year: "2017" },
  { name: "SQL Fundamentals", issuer: "SoloLearn", year: "2019" },
  { name: "JavaScript Fundamentals", issuer: "Grasshopper (Google)", year: "2019" },
  { name: "Programming Fundamentals", issuer: "Programming Hero", year: null },
  { name: "TechGig Open Coding Round", issuer: "TechGig · Certificate of Excellence", year: "2020" },
];

const leadership = [
  {
    role: "Training & Placement Coordinator",
    org: "NIT Jamshedpur",
    period: "2023 — 2025",
    bullets: [
      "Trained 113 students in soft-skills for on-campus internships.",
      "Forged 4+ company partnerships; improved MCA internship landscape by 10%.",
    ],
  },
  {
    role: "Head of Operations & Web Head",
    org: "E-Cell, NIT Jamshedpur",
    period: "2022 — 2024",
    bullets: [
      "3-day Business Conclave — led 110-person team, managed 10 VIPs, 2000+ footfall.",
      "Startup Bootcamp BizBoost — 100+ enrollments.",
      "Led development of E-Cell official website.",
    ],
  },
];

export default function AchievementsPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-10 slide-enter slide-enter-1">
        Achievements
      </p>

      {/* Stats */}
      <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-16"
      >
        {stats.map((s) => (
          <div key={s.label} className="p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] flex flex-col gap-1">
            <p className="text-[#e8e8e8] text-xl font-semibold tracking-[-0.04em]">{s.value}</p>
            <p className="text-[#52525b] text-[11px] font-mono leading-snug">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Competitive Programming */}
      <section className="mb-16">
        <motion.p custom={1} initial="hidden" animate="visible" variants={fadeUp}
          className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6"
        >
          Competitive Programming
        </motion.p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {cpRatings.map((r, i) => (
            <motion.a key={r.platform} href={r.href} target="_blank" rel="noopener noreferrer"
              custom={i + 2} initial="hidden" animate="visible" variants={fadeUp}
              className="group flex flex-col gap-1.5 p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] hover:border-[rgba(255,255,255,0.14)] transition-colors"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
            >
              <p className="text-[#22d3ee] text-lg font-semibold tracking-[-0.03em]">{r.value}</p>
              <p className="text-[#e8e8e8] text-[12px] font-medium tracking-[-0.01em]">{r.platform}</p>
              <p className="text-[#52525b] text-[11px] font-mono">{r.detail}</p>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Stack Overflow */}
      <motion.a
        href={soStats.href}
        target="_blank"
        rel="noopener noreferrer"
        custom={6}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="group flex items-center justify-between gap-4 p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] hover:border-[rgba(255,255,255,0.14)] transition-colors mb-16 block"
        style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
      >
        <div className="flex items-center gap-4">
          <div className="text-[#f48024] font-mono text-sm font-bold shrink-0">SO</div>
          <div>
            <p className="text-[#e8e8e8] text-[14px] font-medium tracking-[-0.02em] group-hover:text-[#22d3ee] transition-colors"
              style={{ transitionDuration: "0.25s" }}>
              Stack Overflow
            </p>
            <p className="text-[#52525b] text-[12px] font-mono">{soStats.reached} people reached · {soStats.answers} answers · {soStats.silver} silver · {soStats.bronze} bronze badges</p>
          </div>
        </div>
        <p className="text-[#22d3ee] text-xl font-semibold tracking-[-0.04em] shrink-0">{soStats.rep}</p>
      </motion.a>

      <div className="border-t border-[rgba(255,255,255,0.06)] mb-16" />

      {/* Competitions */}
      <section className="mb-16">
        <motion.p custom={7} initial="hidden" animate="visible" variants={fadeUp}
          className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6"
        >
          Competitions
        </motion.p>
        <div className="space-y-3">
          {competitions.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div key={c.name} custom={i + 8} initial="hidden" animate="visible" variants={fadeUp}
                className={`flex gap-4 p-5 rounded-xl border bg-[#111] ${c.highlight ? "border-[#22d3ee]/20" : "border-[rgba(255,255,255,0.06)]"}`}
              >
                <div className="shrink-0">
                  <span className={`text-[13px] font-mono font-semibold ${c.highlight ? "text-[#22d3ee]" : "text-[#a1a1aa]"}`}>
                    {c.place}
                  </span>
                </div>
                <div>
                  <p className="text-[#e8e8e8] text-[14px] font-medium tracking-[-0.02em] mb-0.5">{c.name}</p>
                  <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">{c.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <div className="border-t border-[rgba(255,255,255,0.06)] mb-16" />

      {/* Open Source */}
      <section className="mb-16">
        <motion.p custom={13} initial="hidden" animate="visible" variants={fadeUp}
          className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6"
        >
          Open Source
        </motion.p>
        <div className="space-y-3">
          {ossProjects.map((p, i) => (
            <motion.a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer"
              custom={i + 14} initial="hidden" animate="visible" variants={fadeUp}
              className="group flex items-start justify-between gap-4 p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] hover:border-[rgba(255,255,255,0.14)] transition-colors block"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="text-[#e8e8e8] text-[14px] font-medium tracking-[-0.02em] group-hover:text-[#22d3ee] transition-colors"
                    style={{ transitionDuration: "0.25s" }}>
                    {p.name}
                  </p>
                  <span className="text-[10px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded px-1.5 py-0.5">{p.lang}</span>
                  {p.pypi && <span className="text-[10px] font-mono text-[#22d3ee] border border-[#22d3ee]/20 bg-[#22d3ee]/5 rounded px-1.5 py-0.5">PyPI</span>}
                  {p.badge && <span className="text-[10px] font-mono text-[#a78bfa] border border-[#a78bfa]/20 bg-[#a78bfa]/5 rounded px-1.5 py-0.5">{p.badge}</span>}
                </div>
                <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">{p.description}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0 pt-0.5">
                <span className="flex items-center gap-1 text-[12px] font-mono text-[#52525b]"><Star size={11} />{p.stars}</span>
                <span className="flex items-center gap-1 text-[12px] font-mono text-[#333]"><GitFork size={11} />{p.forks}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <div className="border-t border-[rgba(255,255,255,0.06)] mb-16" />

      {/* Hackathons */}
      <section className="mb-16">
        <motion.p custom={18} initial="hidden" animate="visible" variants={fadeUp}
          className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6"
        >
          Hackathons &amp; Events
        </motion.p>
        <div className="space-y-3">
          {hackathons.map((h, i) => {
            const Icon = h.icon;
            return (
              <motion.div key={h.name} custom={i + 19} initial="hidden" animate="visible" variants={fadeUp}
                className="flex gap-4 p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111]"
              >
                <Icon size={14} className="text-[#22d3ee] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#e8e8e8] text-[14px] font-medium tracking-[-0.02em] mb-0.5">{h.name}</p>
                  <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">{h.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      <div className="border-t border-[rgba(255,255,255,0.06)] mb-16" />

      {/* Leadership */}
      <section className="mb-16">
        <motion.p custom={25} initial="hidden" animate="visible" variants={fadeUp}
          className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6"
        >
          Campus Leadership
        </motion.p>
        <div className="space-y-6">
          {leadership.map((l, i) => (
            <motion.div key={l.role} custom={i + 26} initial="hidden" animate="visible" variants={fadeUp}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <div>
                  <span className="text-[#e8e8e8] font-medium text-[14px] tracking-[-0.02em]">{l.role}</span>
                  <span className="text-[#333] mx-2 text-sm">·</span>
                  <span className="text-[#a1a1aa] text-[13px]">{l.org}</span>
                </div>
                <span className="text-[11px] font-mono text-[#52525b] shrink-0">{l.period}</span>
              </div>
              <ul className="space-y-1.5 border-l border-[rgba(255,255,255,0.06)] pl-4">
                {l.bullets.map((b, bi) => (
                  <li key={bi} className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="border-t border-[rgba(255,255,255,0.06)] mb-16" />

      {/* Certifications */}
      <section>
        <motion.p custom={29} initial="hidden" animate="visible" variants={fadeUp}
          className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6"
        >
          Certifications
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {certifications.map((c, i) => (
            <motion.div key={c.name} custom={i + 30} initial="hidden" animate="visible" variants={fadeUp}
              className="flex items-center gap-3 p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111]"
            >
              <Shield size={13} className="text-[#52525b] shrink-0" />
              <div>
                <p className="text-[#e8e8e8] text-[13px] font-medium tracking-[-0.01em]">{c.name}</p>
                <p className="text-[#52525b] text-[11px] font-mono">{c.issuer}{c.year ? ` · ${c.year}` : ""}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}
