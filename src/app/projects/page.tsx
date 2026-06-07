"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowUpRight, Star, Smartphone } from "lucide-react";
import { projects, ALL_TAGS, type ProjectTag } from "@/lib/projects";

const ease: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease },
  }),
};

function SpotlightCard({ children, href }: { children: React.ReactNode; href: string }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  const background = useMotionTemplate`radial-gradient(
    500px circle at ${mouseX}px ${mouseY}px,
    rgba(34, 211, 238, 0.06),
    transparent 80%
  )`;

  return (
    <div className="group relative rounded-xl" onMouseMove={handleMouseMove}>
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{ background }}
      />
      <Link
        href={href}
        className="relative flex flex-col gap-3 p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] hover:border-[rgba(255,255,255,0.14)] transition-all duration-300"
        style={{ transition: `border-color 0.25s cubic-bezier(0.645,0.045,0.355,1)` }}
      >
        {children}
      </Link>
    </div>
  );
}

export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState<ProjectTag | "all">("all");

  const filtered =
    activeTag === "all"
      ? projects
      : projects.filter((p) => p.tags.includes(activeTag));

  return (
    <main className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-3 slide-enter slide-enter-1">
        Projects
      </p>
      <p className="text-[#a1a1aa] text-[14px] mb-10 tracking-[-0.01em] slide-enter slide-enter-2">
        {projects.length} projects — automation, AI, freelance, open-source, and more.
      </p>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-10 slide-enter slide-enter-3">
        {ALL_TAGS.map((tag) => (
          <button
            key={tag.value}
            onClick={() => setActiveTag(tag.value)}
            className={`text-[11px] font-mono px-3 py-1.5 rounded-full border transition-all duration-200 ${
              activeTag === tag.value
                ? "border-[#22d3ee]/30 text-[#22d3ee] bg-[#22d3ee]/8"
                : "border-[rgba(255,255,255,0.06)] text-[#52525b] hover:text-[#a1a1aa] hover:border-[rgba(255,255,255,0.14)]"
            }`}
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Project cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTag}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="space-y-3"
        >
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
            >
              <SpotlightCard href={`/projects/${project.slug}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <p className="text-[#e8e8e8] text-[14px] font-medium tracking-[-0.02em]">
                        {project.name}
                      </p>
                      {project.stars && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#22d3ee]">
                          <Star size={10} />
                          {project.stars}
                        </span>
                      )}
                      {project.playstore && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#a78bfa]">
                          <Smartphone size={10} />
                          Play Store
                        </span>
                      )}
                      <div className="flex flex-wrap gap-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded px-1.5 py-0.5 capitalize"
                          >
                            {tag === "ai" ? "AI/ML" : tag === "oss" ? "OSS" : tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {project.stack.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded px-1.5 py-0.5"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-[#333] group-hover:text-[#22d3ee] shrink-0 mt-0.5 transition-colors duration-200"
                  />
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <p className="text-[#52525b] text-[13px] font-mono">no projects in this category.</p>
      )}
    </main>
  );
}
