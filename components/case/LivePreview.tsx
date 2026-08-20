"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";

function host(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function LivePreview({ project }: { project: Project }) {
  const [loaded, setLoaded] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="live-preview-title"
      className="relative border-y border-line bg-coal/30"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-mist">
                <span
                  aria-hidden
                  className="relative flex h-2 w-2"
                >
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-50" style={{ background: project.color }} />
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: project.color }} />
                </span>
                See it live
              </p>
              <h2
                id="live-preview-title"
                className="mt-3 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl"
              >
                The real, deployed {project.title}.
              </h2>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-ink transition-colors duration-300 hover:brightness-110 sm:px-7 sm:py-3.5"
              style={{ background: project.color }}
            >
              {project.visitLabel}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </div>

          {/* Viewer frame */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-coal shadow-2xl shadow-black/40">
            {/* Browser chrome */}
            <div
              className="flex items-center gap-3 border-b border-line bg-ink/80 px-4 py-3"
              style={{ borderColor: "rgba(255,255,255,0.08)" }}
            >
              <div className="flex gap-1.5" aria-hidden>
                <span className="h-3 w-3 rounded-full bg-ember/80" />
                <span className="h-3 w-3 rounded-full bg-acid/80" />
                <span className="h-3 w-3 rounded-full bg-ice/80" />
              </div>
              <div className="flex flex-1 items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-xs text-mist">
                <svg
                  aria-hidden
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span className="truncate">{host(project.url)}</span>
              </div>
              <span
                className="hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest sm:flex"
                style={{ background: `${project.color}1A`, color: project.color }}
              >
                Live
              </span>
            </div>

            {/* Iframe + loader */}
            <div className="relative h-[62vh] w-full min-h-[420px] bg-ink">
              {!loaded && (
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-8"
                  aria-hidden
                >
                  <div
                    className="h-9 w-9 animate-spin rounded-full border-2 border-transparent"
                    style={{ borderTopColor: project.color, borderRightColor: project.color }}
                  />
                  <p className="text-sm text-mist">Loading the live {project.title}…</p>
                </div>
              )}
              <iframe
                src={project.url}
                title={`${project.title} — live product preview`}
                onLoad={() => setLoaded(true)}
                loading="lazy"
                referrerPolicy="no-referrer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${
                  loaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </div>

          <p className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-mist">
            <span>This is the deployed product — you can click through it right here.</span>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              className="underline-link text-paper"
            >
              Open {project.url.replace(/^https?:\/\//, "")} in a new tab
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}