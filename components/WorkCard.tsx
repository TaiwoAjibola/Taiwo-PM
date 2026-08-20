"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";
import { CardVisual } from "@/components/CardVisual";

export function WorkCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block"
      data-cursor="hover"
      aria-label={`${project.title} — ${project.tagline}. Open case study.`}
    >
      <div className="relative overflow-hidden rounded-3xl border border-line bg-coal transition-colors duration-500 group-hover:border-opacity-100 group-hover:border-t-line">
        <CardVisual project={project} index={project.index} />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{ background: `${project.color}1A`, color: project.color }}
            >
              {project.productKind}
            </span>
            {project.chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-line px-3 py-1 text-xs text-mist"
              >
                {c}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-2 max-w-lg text-base leading-relaxed text-mist">
                {project.tagline}
              </p>
            </div>
            <span
              aria-hidden
              className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-paper transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-acid group-hover:text-ink"
            >
              ↗
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
            {project.metrics.slice(0, 3).map((m) => (
              <div key={m.label}>
                <div className="font-display text-lg font-semibold" style={{ color: project.color }}>
                  {m.value}
                  {m.suffix ?? ""}
                </div>
                <div className="text-xs text-mist">{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full transition-transform duration-500 ease-out group-hover:scale-x-100"
          style={{ background: project.color }}
        />
      </div>
    </Link>
  );
}