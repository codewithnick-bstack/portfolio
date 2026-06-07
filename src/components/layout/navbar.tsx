"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "experience", href: "/experience" },
  { label: "education", href: "/education" },
  { label: "projects", href: "/projects" },
  { label: "achievements", href: "/achievements" },
  { label: "resume", href: "/resume" },
  { label: "cv", href: "/cv" },
];

const ease = "cubic-bezier(0.645,0.045,0.355,1)";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[rgba(255,255,255,0.05)] bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="max-w-2xl mx-auto px-6 h-11 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="text-xs font-mono text-[#52525b] hover:text-[#a1a1aa] transition-colors"
            style={{ transitionDuration: "0.25s", transitionTimingFunction: ease }}
          >
            nikhil singh
          </Link>

          {/* Desktop links */}
          <div className="hidden sm:flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] font-mono transition-colors ${
                  isActive(link.href) ? "text-[#22d3ee]" : "text-[#52525b] hover:text-[#a1a1aa]"
                }`}
                style={{ transitionDuration: "0.25s", transitionTimingFunction: ease }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:nikhilsingh526452@gmail.com"
              className="text-[11px] font-mono text-[#52525b] hover:text-[#22d3ee] transition-colors"
              style={{ transitionDuration: "0.25s", transitionTimingFunction: ease }}
            >
              email
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden text-[#52525b] hover:text-[#a1a1aa] transition-colors p-1"
            style={{ transitionDuration: "0.2s" }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`sm:hidden fixed inset-0 z-40 transition-all duration-300 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        style={{ transitionTimingFunction: ease }}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-[#0a0a0a]/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <div
          className={`absolute top-11 left-0 right-0 bg-[#0f0f0f] border-b border-[rgba(255,255,255,0.06)] transition-all duration-300 ${
            open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
          style={{ transitionTimingFunction: ease }}
        >
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2.5 text-[13px] font-mono border-b border-[rgba(255,255,255,0.04)] last:border-0 transition-colors ${
                  isActive(link.href) ? "text-[#22d3ee]" : "text-[#52525b] hover:text-[#a1a1aa]"
                }`}
                style={{ transitionDuration: "0.2s" }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="mailto:nikhilsingh526452@gmail.com"
              onClick={() => setOpen(false)}
              className="py-2.5 text-[13px] font-mono text-[#52525b] hover:text-[#22d3ee] transition-colors"
              style={{ transitionDuration: "0.2s" }}
            >
              email
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
