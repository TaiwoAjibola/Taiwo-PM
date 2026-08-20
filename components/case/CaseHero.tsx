"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";
import { CountUp } from "@/components/CountUp";

const EASE = [0.22, 1, 0.36, 1] as const;

function specValue(term: string, p: Project) {
  switch (term) {
    case "Role":
      return p.role;
    case "Scope":
      return p.scope;
    case "Market":
      return p.market;
    default:
      return "";
  }
}

export function CaseHero({ project }: { project: Project }) {
  const reduce = useReducedMotion();

  const specs = ["Role", "Scope", "Market"];

  return (
    <header className="relative overflow-hidden pb-16 pt-40">
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[34rem] w-[34rem] rounded-full opacity-25 blur-[120px]"
        style={{ background: project.color }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-wrap items-center gap-4"
        >
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-mist transition-colors duration-200 hover:border-acid hover:text-acid"
            data-cursor="hover"
          >
            <span aria-hidden>←</span> Back to work
          </Link>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor="hover"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-paper transition-colors duration-200 hover:border-transparent"
            style={{ color: project.color, borderColor: `${project.color}40` }}
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: project.color }} />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: project.color }} />
            </span>
            {project.visitLabel}
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
          <span className="hidden text-sm text-mist sm:inline">
            Case Study {project.index} of 03
          </span>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
          className="mt-12 flex flex-wrap items-center gap-2"
        >
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ background: `${project.color}1A`, color: project.color }}
          >
            {project.productKind}
          </span>
          {project.chips.map((c) => (
            <span key={c} className="rounded-full border border-line px-3 py-1 text-xs text-mist">
              {c}
            </span>
          ))}
        </motion.div>

        <h1 className="mt-6 font-display font-semibold leading-[0.92] tracking-tighter">
          <span className="block text-6xl sm:text-8xl lg:text-[7.5rem]">
            {project.title.split(" ").map((w, i) => (
              <motion.span
                key={i}
                className="mr-[0.08em] inline-block overflow-hidden pb-1 align-bottom last:mr-0"
                initial={reduce ? false : { y: "112%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.25 + i * 0.08, ease: EASE }}
              >
                <span className="inline-block">{w}</span>
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
          className="mt-6 max-w-2xl text-xl leading-relaxed text-mist"
        >
          {project.tagline}
        </motion.p>

        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE }}
          className="mt-14 grid gap-x-10 gap-y-7 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {specs.map((term) => (
            <div key={term}>
              <dt className="text-xs font-semibold uppercase tracking-widest text-mist">{term}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-paper/90">
                {specValue(term, project)}
              </dd>
            </div>
          ))}
        </motion.dl>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          className="mt-12"
        >
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full bg-white/5 px-3 py-1.5 text-sm text-paper/80 transition-colors duration-200 hover:bg-white/10"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
        >
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="bg-ink/80 px-6 py-6 backdrop-blur"
            >
              <div className="font-display text-3xl font-semibold tracking-tight" style={{ color: project.color }}>
                {isNumeric(m.value) ? <CountUp end={num(m.value)} suffix={m.suffix ?? ""} /> : (
                  <>
                    {m.value}
                    {m.suffix ?? ""}
                  </>
                )}
              </div>
              <div className="mt-2 text-sm text-mist">{m.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 flex items-center gap-3 text-sm text-mist"
        >
          <span aria-hidden className="h-px w-10 bg-mist/40" />
          {project.version}
        </motion.p>
      </div>
    </header>
  );
}

function isNumeric(v: string) {
  return /^\d+$/.test(v) || /^<?\d+$/.test(v);
}
function num(v: string) {
  const match = v.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}