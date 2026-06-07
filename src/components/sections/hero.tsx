"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, SquareArrowOutUpRight } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/codewithnick", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/codewithnick/", icon: Linkedin },
  { label: "Email", href: "mailto:nikhilsingh526452@gmail.com", icon: Mail },
  { label: "Stack Overflow", href: "https://stackoverflow.com/users/13520358/nikhil-singh", icon: SquareArrowOutUpRight },
];

export function Hero() {
  return (
    <section className="px-6 pt-32 pb-16 max-w-2xl mx-auto">
      <div className="slide-enter slide-enter-1">
        <p className="text-sm font-mono text-[#888] mb-5 tracking-wide">hey, I&apos;m</p>
      </div>

      <div className="slide-enter slide-enter-2">
        <h1 className="text-5xl sm:text-6xl font-semibold text-[#f0f0f0] mb-3 tracking-[-0.04em] leading-[1.05]">
          Nikhil Singh
        </h1>
      </div>

      <div className="slide-enter slide-enter-3">
        <p className="text-lg text-[#888] mb-5 tracking-[-0.02em]">
          Automation Engineer &amp; AI-First Engineer
        </p>
      </div>

      <div className="slide-enter slide-enter-4">
        <div className="flex items-center gap-2 mb-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22c55e]/25 bg-[#22c55e]/8 px-2.5 py-1 text-xs text-[#22c55e] font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e] animate-pulse" />
            Available for remote work
          </span>
        </div>
      </div>

      <div className="slide-enter slide-enter-5">
        <p className="text-[#aaa] leading-relaxed mb-8 max-w-md text-[15px] tracking-[-0.01em]">
          I build things that automate, observe, and ship. 3+ years at BrowserStack on testing infrastructure and agentic systems.
        </p>

        <div className="flex gap-5 flex-wrap">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-[#666] hover:text-[#f0f0f0] transition-colors duration-150"
              >
                <Icon size={14} />
                <span className="tracking-[-0.01em]">{link.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
