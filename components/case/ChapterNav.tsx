"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";

function slugify(kicker: string) {
  return kicker.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function ChapterNav({ project }: { project: Project }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const nodes = project.chapters.map((c) =>
      document.getElementById(`chapter-${slugify(c.kicker)}`)
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = nodes.indexOf(e.target as HTMLElement);
            if (idx >= 0) setActive(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    nodes.forEach((n) => n && observer.observe(n));
    return () => observer.disconnect();
  }, [project.chapters]);

  return (
    <nav
      aria-label={`${project.title} chapters`}
      className="sticky top-32 hidden max-h-[70vh] overflow-y-auto pr-2 lg:block"
    >
      <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-mist">
        Contents
      </p>
      <ol className="space-y-1">
        {project.chapters.map((c, i) => {
          const id = slugify(c.kicker);
          const isActive = active === i;
          return (
            <li key={id}>
              <a
                href={`#chapter-${id}`}
                data-cursor="hover"
                className={`group flex items-start gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
                  isActive
                    ? "text-paper"
                    : "text-mist hover:text-paper"
                }`}
                style={isActive ? { background: `${project.color}14` } : undefined}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`shrink-0 font-display text-[11px] font-bold transition-colors ${
                    isActive ? "" : "text-mist/50 group-hover:text-mist"
                  }`}
                  style={isActive ? { color: project.color } : undefined}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="leading-snug">{c.kicker}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}