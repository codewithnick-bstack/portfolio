"use client";

import { motion } from "framer-motion";

const skillGroups = [
  { label: "Languages", skills: ["Python", "TypeScript", "JavaScript", "Bash"] },
  { label: "Infrastructure", skills: ["Kubernetes", "Docker", "Jenkins", "Linux", "AWS"] },
  { label: "Backend", skills: ["FastAPI", "Node.js", "PostgreSQL", "MongoDB", "Redis"] },
  { label: "AI / Agents", skills: ["LangChain", "LangGraph", "OpenAI API", "Embeddings"] },
  { label: "Tools", skills: ["Git", "GitHub Actions", "Playwright", "Selenium"] },
];

export function Skills() {
  return (
    <section id="skills" className="px-6 py-12 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-7">
          Skills
        </h2>
        <div className="space-y-5">
          {skillGroups.map((group) => (
            <div key={group.label} className="flex gap-4 items-start">
              <p className="text-[11px] text-[#444] font-mono w-24 shrink-0 pt-1">{group.label}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[12px] text-[#999] border border-[#252525] rounded-md px-2 py-1 hover:border-[#3a3a3a] hover:text-[#ccc] transition-colors duration-150 font-mono"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-7 text-[11px] text-[#444] font-mono">
          learning → LangGraph · OpenTelemetry · Go · dbt
        </p>
      </motion.div>
    </section>
  );
}
