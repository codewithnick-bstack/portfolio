"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";

const contacts = [
  { label: "Email", value: "nikhilsingh526452@gmail.com", href: "mailto:nikhilsingh526452@gmail.com", icon: Mail },
  { label: "GitHub", value: "codewithnick", href: "https://github.com/codewithnick", icon: Github },
  { label: "LinkedIn", value: "codewithnick", href: "https://linkedin.com/in/codewithnick/", icon: Linkedin },
];

export function Contact() {
  return (
    <section id="contact" className="px-6 py-12 pb-24 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-4">
          Contact
        </h2>
        <p className="text-[15px] text-[#777] mb-7 max-w-sm leading-relaxed tracking-[-0.01em]">
          Open to remote engineering roles in automation, infrastructure, and AI systems.
        </p>
        <div className="space-y-3">
          {contacts.map((c) => {
            const Icon = c.icon;
            return (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 w-fit"
              >
                <Icon size={13} className="text-[#444] group-hover:text-[#888] transition-colors" />
                <span className="text-[14px] text-[#666] group-hover:text-[#f0f0f0] transition-colors duration-150 tracking-[-0.01em]">
                  {c.value}
                </span>
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
