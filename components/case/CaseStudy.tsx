"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/data/projects";
import { CaseHero } from "@/components/case/CaseHero";
import { Chapter } from "@/components/case/Chapter";
import { ChapterNav } from "@/components/case/ChapterNav";
import { LivePreview } from "@/components/case/LivePreview";

const EASE = [0.22, 1, 0.36, 1] as const;

function slugify(kicker: string) {
  return kicker.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function RevealBlock({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function CaseStudy({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  return (
    <>
      <CaseHero project={project} />
      <LivePreview project={project} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <ChapterNav project={project} />

          <div className="min-w-0">
            {project.chapters.map((c) => (
              <Chapter
                key={slugify(c.kicker)}
                id={`chapter-${slugify(c.kicker)}`}
                chapter={c}
                accent={project.color}
              />
            ))}

            {/* The decision that mattered */}
            <section className="scroll-mt-32 border-t border-line py-16 sm:py-20">
              <RevealBlock>
                <p className="text-xs font-semibold uppercase tracking-widest text-mist">
                  The bet I&apos;d defend
                </p>
                <blockquote
                  className="mt-4 max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight text-paper sm:text-3xl"
                  style={{ color: project.color }}
                >
                  {project.decided}
                </blockquote>
              </RevealBlock>
            </section>

            {/* Takeaways */}
            <section className="border-t border-line py-16 sm:py-20">
              <RevealBlock>
                <div className="flex items-center gap-4">
                  <span className="font-display text-sm font-semibold" style={{ color: project.color }}>
                    →
                  </span>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                    What I&apos;d keep · What I&apos;d iterate
                  </h2>
                </div>
              </RevealBlock>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <RevealBlock delay={0.08}>
                  <div className="h-full rounded-2xl border border-acid/30 bg-acid/[0.04] p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-acid">
                      Keep
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {project.takeaways.keep.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-paper/90">
                          <span aria-hidden className="mt-1.5 h-1 w-4 shrink-0 rounded-full bg-acid/70" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealBlock>
                <RevealBlock delay={0.14}>
                  <div className="h-full rounded-2xl border border-line bg-coal/50 p-6">
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-mist">
                      Iterate next
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {project.takeaways.iterate.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 text-sm leading-relaxed text-paper/90">
                          <span aria-hidden className="mt-1.5 h-1 w-4 shrink-0 rounded-full bg-mist/60" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </RevealBlock>
              </div>
            </section>

            {/* Bottom line */}
            <section className="relative overflow-hidden rounded-3xl border border-line p-8 sm:p-12">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
                style={{ background: project.color }}
                aria-hidden
              />
              <RevealBlock>
                <p className="text-xs font-semibold uppercase tracking-widest text-mist">
                  Bottom line
                </p>
                <p className="mt-5 max-w-3xl text-xl leading-relaxed text-paper sm:text-2xl">
                  {project.bottomLine}
                </p>
              </RevealBlock>
            </section>
          </div>
        </div>

        {/* Adjacent projects */}
        <nav
          aria-label="More case studies"
          className="mt-20 grid gap-6 border-t border-line pt-14 md:grid-cols-2"
        >
          {[prev, next].map((p, i) => (
            <RevealBlock key={p.slug} delay={i * 0.08}>
              <Link
                href={`/work/${p.slug}`}
                data-cursor="hover"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-coal/40 p-6 transition-colors duration-300 hover:border-acid/40 sm:p-8"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-mist">
                    {i === 0 ? "← Previous" : "Next →"}
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
                    {p.title}
                  </p>
                  <p className="mt-1 text-sm text-mist">{p.productKind}</p>
                </div>
                <span
                  aria-hidden
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-paper transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-acid group-hover:text-ink"
                >
                  ↗
                </span>
              </Link>
            </RevealBlock>
          ))}
        </nav>
      </div>
    </>
  );
}