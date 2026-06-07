import Link from "next/link";

export default function NotFound() {
  return (
    <main className="max-w-2xl mx-auto px-6 pt-40 pb-20">
      <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-6">404</p>
      <h1 className="text-4xl font-semibold text-[#e8e8e8] tracking-[-0.04em] mb-4">
        Page not found
      </h1>
      <p className="text-[#52525b] text-[14px] mb-8 tracking-[-0.01em]">
        Nothing here. Check the URL or go back home.
      </p>
      <Link
        href="/"
        className="text-[13px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 hover:text-[#22d3ee] hover:border-[#22d3ee]/30 transition-all"
        style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
      >
        ← home
      </Link>
    </main>
  );
}
