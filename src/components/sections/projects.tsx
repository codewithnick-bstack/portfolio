"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ChevronDown } from "lucide-react";

type Tag = "all" | "automation" | "ai" | "backend" | "tools";

const projects = [
  {
    name: "detectadeal",
    description: "Price tracker and deal detector. Monitors e-commerce listings and alerts when prices drop below thresholds.",
    detail: "Built a distributed scraping pipeline with async Python workers, PostgreSQL for price history, and a FastAPI endpoint for alerts. Handles dynamic JS-rendered pages via Playwright. Configurable threshold rules per product.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Playwright"],
    tags: ["automation", "backend"] as Tag[],
    github: "https://github.com/codewithnick/detectadeal",
  },
  {
    name: "searchenginepy",
    description: "Lightweight search engine built from scratch in Python. TF-IDF ranking, inverted index, web crawler.",
    detail: "Implemented tokenization, stop-word filtering, TF-IDF scoring, and a BFS web crawler from first principles. No search libraries — pure algorithmic implementation for learning and demoing IR concepts.",
    stack: ["Python"],
    tags: ["backend", "tools"] as Tag[],
    github: "https://github.com/codewithnick/searchenginepy",
  },
  {
    name: "Igbot",
    description: "Instagram automation bot. Handles scheduled interactions using headless browser automation.",
    detail: "Session-persistent headless Chromium automation with action throttling to avoid rate limits. Configurable schedule, action queuing, and failure recovery. Used for growth automation across multiple accounts.",
    stack: ["Python", "Selenium", "Chromium"],
    tags: ["automation"] as Tag[],
    github: "https://github.com/codewithnick/Igbot",
  },
  {
    name: "ADDMIE",
    description: "Academic document and data management system. Streamlines student record workflows.",
    detail: "Full-stack Django application for NIT Jamshedpur department use. Role-based access control, document upload/versioning, automated report generation in PDF. Reduced manual clerk work significantly.",
    stack: ["Python", "Django", "PostgreSQL"],
    tags: ["backend"] as Tag[],
    github: "https://github.com/codewithnick/ADDMIE",
  },
  {
    name: "SpaceShooter",
    description: "2D arcade space shooter game. Waves, scoring, power-ups, built with Pygame.",
    detail: "Entity-component architecture in Pygame. Procedural wave generation, collision detection, particle effects, and a high-score system. Built as an exploration of game loop mechanics and state management.",
    stack: ["Python", "Pygame"],
    tags: ["tools"] as Tag[],
    github: "https://github.com/codewithnick/SpaceShooter",
  },
  {
    name: "Attendance Management System",
    description: "Automated attendance tracking with face recognition and reporting dashboard.",
    detail: "OpenCV face detection pipeline with a SQLite attendance store and a reporting UI. Designed for classroom use — camera feed → recognition → auto-mark → export CSV. Built during MCA as a capstone project.",
    stack: ["Python", "OpenCV", "SQLite"],
    tags: ["ai", "automation"] as Tag[],
    github: "https://github.com/codewithnick",
  },
];

const FILTERS: { label: string; value: Tag }[] = [
  { label: "All", value: "all" },
  { label: "Automation", value: "automation" },
  { label: "AI / ML", value: "ai" },
  { label: "Backend", value: "backend" },
  { label: "Tools", value: "tools" },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<Tag>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = projects.filter(
    (p) => activeFilter === "all" || p.tags.includes(activeFilter)
  );

  return (
    <section id="projects" className="px-6 py-12 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-6">
          Projects
        </h2>

        {/* Filter pills */}
        <div className="flex gap-2 flex-wrap mb-7">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`text-xs font-mono px-3 py-1.5 rounded-full border transition-all duration-150 ${
                activeFilter === f.value
                  ? "border-[#f0f0f0]/30 bg-[#f0f0f0]/8 text-[#f0f0f0]"
                  : "border-[#2a2a2a] text-[#555] hover:text-[#888] hover:border-[#3a3a3a]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Project list */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const isOpen = expanded === project.name;
              return (
                <motion.div
                  key={project.name}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="group rounded-lg border border-[#2a2a2a] bg-[#111] hover:border-[#3a3a3a] transition-colors duration-150"
                >
                  {/* Card header — always visible */}
                  <button
                    onClick={() => setExpanded(isOpen ? null : project.name)}
                    className="w-full text-left p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <h3 className="text-sm font-medium text-[#e8e8e8] tracking-[-0.02em]">
                            {project.name}
                          </h3>
                          <div className="flex gap-1">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-[10px] font-mono text-[#555] border border-[#2a2a2a] rounded px-1.5 py-0.5"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-[#666] leading-relaxed">
                          {project.description}
                        </p>
                      </div>
                      <ChevronDown
                        size={14}
                        className={`text-[#444] shrink-0 mt-0.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </div>
                  </button>

                  {/* Expandable detail */}
                  <div
                    className="grid transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-4 border-t border-[#1e1e1e]">
                        <p className="text-xs text-[#777] leading-relaxed mt-3 mb-3">
                          {project.detail}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-wrap gap-1.5">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="text-[10px] font-mono text-[#666] border border-[#222] rounded px-1.5 py-0.5"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="flex items-center gap-1 text-xs text-[#555] hover:text-[#f0f0f0] transition-colors"
                          >
                            <Github size={12} />
                            <span className="font-mono">source</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-xs text-[#444] font-mono py-4">no projects in this category yet</p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
