"use client";

import { motion } from "framer-motion";

const ease: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.1, ease },
  }),
};

const education = [
  {
    institution: "NIT Jamshedpur",
    degree: "Master of Computer Applications (MCA)",
    period: "2019 – 2022",
    location: "Jamshedpur, India",
    notes: [
      "CGPA: 8.10.",
      "Built ADDMIE — academic document and data management system for department use.",
      "Training & Placement Coordinator — trained 113 students, forged 4+ company partnerships.",
      "Head of Operations & Web Head, E-Cell — 3-day Business Conclave, 2000+ footfall, 110-person team.",
      "AIR 7 at Codewalkerz 2023 — all-India mega coding event with 2000+ registrations.",
    ],
  },
  {
    institution: "Bhartiya Vidya Bhavan's",
    degree: "Bachelor of Science — Computer Science",
    period: "2016 – 2019",
    location: "Mumbai, India",
    notes: [
      "CGPA: 9.63 — top of cohort.",
      "Core CS fundamentals — data structures, algorithms, mathematics.",
      "Started freelancing during final year — first paid Python automation projects.",
      "1st place C debugging (Patkar College), 3rd place C coding (MVCEC) during this period.",
    ],
  },
];

export default function EducationPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-10 slide-enter slide-enter-1">
        Education
      </p>

      <div className="space-y-10">
        {education.map((entry, i) => (
          <motion.div
            key={entry.institution + entry.degree}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-4">
              <div>
                <span className="text-[#e8e8e8] font-medium text-[15px] tracking-[-0.02em]">
                  {entry.institution}
                </span>
                <span className="text-[#333] mx-2 text-sm">·</span>
                <span className="text-[#a1a1aa] text-[14px] tracking-[-0.01em]">{entry.degree}</span>
              </div>
              <div className="text-right shrink-0">
                <span className="text-[11px] font-mono text-[#52525b]">{entry.period}</span>
                <span className="text-[#333] mx-1.5 text-[11px]">·</span>
                <span className="text-[11px] font-mono text-[#333]">{entry.location}</span>
              </div>
            </div>

            <ul className="space-y-2 border-l border-[rgba(255,255,255,0.06)] pl-4 ml-0.5">
              {entry.notes.map((note, ni) => (
                <li key={ni} className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">
                  {note}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
