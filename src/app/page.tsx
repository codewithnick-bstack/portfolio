"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, SquareArrowOutUpRight, ArrowUpRight } from "lucide-react";

const ease: [number, number, number, number] = [0.645, 0.045, 0.355, 1];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/codewithnick", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/codewithnick/", icon: Linkedin },
  { label: "Email", href: "mailto:nikhilsingh526452@gmail.com", icon: Mail },
  {
    label: "Stack Overflow",
    href: "https://stackoverflow.com/users/13520358/nikhil-singh",
    icon: SquareArrowOutUpRight,
  },
];

const navCards = [
  {
    title: "Work Experience",
    description: "BrowserStack, freelance automation — timeline of roles and impact.",
    href: "/experience",
    label: "01",
  },
  {
    title: "Education",
    description: "MCA from NIT Jamshedpur, B.Sc. Computer Science — degrees and coursework.",
    href: "/education",
    label: "02",
  },
  {
    title: "Projects",
    description: "Open-source tools, automation systems, AI experiments.",
    href: "/projects",
    label: "03",
  },
  {
    title: "Achievements",
    description: "OSS milestones, hackathons, certifications — 148+ GitHub stars.",
    href: "/achievements",
    label: "04",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease },
  }),
};

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6">
      {/* Hero */}
      <section className="pt-32 pb-16">
        <div className="slide-enter slide-enter-1">
          <p className="text-xs font-mono text-[#52525b] mb-5 tracking-[0.12em] uppercase">
            hey, I&apos;m
          </p>
        </div>

        <div className="slide-enter slide-enter-2">
          <h1 className="text-5xl sm:text-6xl font-semibold text-[#e8e8e8] mb-3 tracking-[-0.04em] leading-[1.05]">
            Nikhil Singh
          </h1>
        </div>

        <div className="slide-enter slide-enter-3">
          <p className="text-lg text-[#a1a1aa] mb-5 tracking-[-0.02em]">
            Automation Engineer &amp; AI-First Engineer
          </p>
        </div>

        <div className="slide-enter slide-enter-4">
          <div className="flex items-center gap-2 mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/20 bg-[#22c55e]/6 px-2.5 py-1 text-xs text-[#22c55e] font-mono">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] animate-pulse" />
              Open to opportunities
            </span>
          </div>
        </div>

        <div className="slide-enter slide-enter-5">
          <p className="text-[#a1a1aa] leading-relaxed mb-3 max-w-md text-[15px] tracking-[-0.01em]">
            I build things that automate, observe, and ship.
          </p>
          <p className="text-[#52525b] leading-relaxed mb-8 max-w-md text-[14px] tracking-[-0.01em]">
            Software engineer at BrowserStack working on testing infrastructure and agentic systems.
            3+ years of production Python, TypeScript, and Kubernetes. Previously years of freelance
            automation work.
          </p>

          <div className="flex gap-5 flex-wrap">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm text-[#52525b] hover:text-[#22d3ee] transition-colors"
                  style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
                >
                  <Icon size={14} />
                  <span className="tracking-[-0.01em]">{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-[rgba(255,255,255,0.06)]" />

      {/* Nav Cards */}
      <section className="py-14">
        <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-8">
          Explore
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {navCards.map((card, i) => (
            <motion.div
              key={card.href}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Link
                href={card.href}
                className="group flex flex-col justify-between h-full p-5 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#111] hover:border-[rgba(255,255,255,0.14)] hover:bg-[#161616] transition-all"
                style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
              >
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-[#e8e8e8] font-medium text-sm tracking-[-0.02em]">
                      {card.title}
                    </p>
                    <span className="text-[10px] font-mono text-[#333] group-hover:text-[#22d3ee] transition-colors shrink-0 mt-0.5"
                      style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
                    >
                      {card.label}
                    </span>
                  </div>
                  <p className="text-[#52525b] text-[13px] leading-relaxed tracking-[-0.01em]">
                    {card.description}
                  </p>
                </div>
                <div className="flex justify-end mt-4">
                  <ArrowUpRight
                    size={13}
                    className="text-[#333] group-hover:text-[#22d3ee] transition-colors"
                    style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-[rgba(255,255,255,0.06)]" />

      {/* Contact */}
      <section id="contact" className="py-14">
        <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-8">
          Contact
        </p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
        >
          <p className="text-[#a1a1aa] text-[15px] leading-relaxed tracking-[-0.01em] mb-6 max-w-md">
            Open to remote roles, contract automation work, and interesting problems. Reach out
            directly — I respond to every message.
          </p>
          <div className="flex flex-col gap-3">
            <a
              href="mailto:nikhilsingh526452@gmail.com"
              className="inline-flex items-center gap-2 text-[14px] text-[#52525b] hover:text-[#22d3ee] transition-colors tracking-[-0.01em]"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
            >
              <Mail size={14} />
              nikhilsingh526452@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/codewithnick/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] text-[#52525b] hover:text-[#22d3ee] transition-colors tracking-[-0.01em]"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
            >
              <Linkedin size={14} />
              linkedin.com/in/codewithnick
            </a>
            <a
              href="https://github.com/codewithnick"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[14px] text-[#52525b] hover:text-[#22d3ee] transition-colors tracking-[-0.01em]"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
            >
              <Github size={14} />
              github.com/codewithnick
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgba(255,255,255,0.06)] py-6">
        <p className="text-[11px] font-mono text-[#333]">
          built with next.js · © 2026 nikhil singh
        </p>
      </footer>
    </main>
  );
}
