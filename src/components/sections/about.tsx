"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="px-6 py-12 max-w-2xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-xs font-mono text-[#555] uppercase tracking-[0.12em] mb-7">
          About
        </h2>
        <div className="space-y-4 text-[#aaa] leading-[1.75] text-[15px] tracking-[-0.01em]">
          <p>
            I build automation systems and AI-first products. Currently a software engineer at{" "}
            <span className="text-[#f0f0f0] font-medium">BrowserStack</span> working on testing infrastructure
            and agentic systems — things that replace repetitive human work with reliable machines.
          </p>
          <p>
            MCA from <span className="text-[#f0f0f0] font-medium">NIT Jamshedpur</span>. Before that,
            years of freelancing across web automation, scraping, and backend systems — where you learn
            fast because the client notices when it breaks.
          </p>
          <p>
            My stack spans Python, TypeScript, Kubernetes, and LangChain. Most interested in the overlap
            between infrastructure and intelligence — systems that observe themselves and get better.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
