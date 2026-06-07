"use client";

import { motion } from "framer-motion";

const education = [
  {
    institution: "NIT Jamshedpur",
    degree: "Master of Computer Applications (MCA)",
    period: "2019 — 2022",
    location: "Jamshedpur, India",
    notes: [
      "Built ADDMIE — academic document management system for department use",
      "Courses: Algorithms, OS, DBMS, Computer Networks, Software Engineering",
      "Developed strong foundations in distributed systems and backend architecture",
    ],
  },
  {
    institution: "Undergraduate",
    degree: "Bachelor of Science — Computer Science",
    period: "2016 — 2019",
    location: "India",
    notes: [
      "Core CS fundamentals — data structures, algorithms, mathematics",
      "Started freelancing during final year — first paid Python automation projects",
    ],
  },
];

export function Education() {
  return (
    <section id="education" className="px-6 py-12 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-7">
          Education
        </h2>
        <div className="space-y-8">
          {education.map((edu) => (
            <div key={edu.institution}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                <div>
                  <span className="text-[#e8e8e8] font-medium tracking-[-0.02em]">{edu.institution}</span>
                  <span className="text-[#666] text-sm"> · {edu.degree}</span>
                </div>
                <span className="text-xs text-[#555] font-mono shrink-0">{edu.period}</span>
              </div>
              <p className="text-[10px] text-[#444] font-mono mb-3">{edu.location}</p>
              <ul className="space-y-1.5">
                {edu.notes.map((n, i) => (
                  <li key={i} className="text-[14px] text-[#888] flex gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#333] shrink-0" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
