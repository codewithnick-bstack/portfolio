import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Github, Star, Package, ExternalLink, Smartphone } from "lucide-react";
import { projects } from "@/lib/projects";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default function ProjectPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) notFound();

  return (
    <main className="max-w-2xl mx-auto px-6 pt-28 pb-20">
      {/* Back */}
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#52525b] hover:text-[#22d3ee] transition-colors mb-10"
        style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
      >
        <ArrowLeft size={12} />
        Projects
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-[#e8e8e8] tracking-[-0.04em] mb-2">
          {project.name}
        </h1>
        <p className="text-[#a1a1aa] text-[15px] tracking-[-0.02em] mb-3">{project.description}</p>
        <div className="flex flex-wrap gap-3">
          {project.stars && (
            <span className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#52525b]">
              <Star size={11} className="text-[#22d3ee]" />
              {project.stars} stars
            </span>
          )}
          {project.pypi && (
            <a
              href={project.pypi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-mono text-[#22d3ee] hover:text-[#e8e8e8] transition-colors"
              style={{ transitionDuration: "0.25s" }}
            >
              <Package size={11} />
              PyPI
            </a>
          )}
        </div>
      </div>

      {/* Stack */}
      <div className="mb-8">
        <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-3">Stack</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="text-[12px] font-mono text-[#a1a1aa] border border-[rgba(255,255,255,0.06)] rounded px-2.5 py-1"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="mb-8">
        <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-3">Category</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono text-[#22d3ee] border border-[#22d3ee]/20 bg-[#22d3ee]/5 rounded-full px-2.5 py-1 capitalize"
            >
              {tag === "ai" ? "AI / ML" : tag}
            </span>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="mb-10">
        <p className="text-xs font-mono text-[#52525b] uppercase tracking-[0.12em] mb-3">About</p>
        <p className="text-[#a1a1aa] text-[15px] leading-relaxed tracking-[-0.01em]">
          {project.detail}
        </p>
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-3">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[13px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 hover:text-[#22d3ee] hover:border-[#22d3ee]/30 transition-all"
          style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
        >
          <Github size={14} />
          View on GitHub
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 hover:text-[#22d3ee] hover:border-[#22d3ee]/30 transition-all"
            style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
          >
            <ExternalLink size={14} />
            Live
          </a>
        )}
        {project.playstore && (
          <a
            href={project.playstore}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] font-mono text-[#52525b] border border-[rgba(255,255,255,0.06)] rounded-lg px-4 py-2.5 hover:text-[#a78bfa] hover:border-[#a78bfa]/30 transition-all"
            style={{ transitionDuration: "0.25s", transitionTimingFunction: "cubic-bezier(0.645,0.045,0.355,1)" }}
          >
            <Smartphone size={14} />
            Play Store
          </a>
        )}
      </div>
    </main>
  );
}
