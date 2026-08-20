"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export function Footer() {
  const reduce = useReducedMotion();

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-ash/40 to-ash/20" />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-24 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm uppercase tracking-[0.2em] text-mist"
          >
            Next chapter starts now
          </motion.p>

          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
          >
            Let&apos;s build the{" "}
            <span className="relative inline-block">
              <span className="text-outline-acid">next</span>
              <motion.span
                aria-hidden
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="absolute -bottom-2 left-0 h-1 w-full origin-left bg-acid sm:-bottom-3"
              />
            </span>{" "}
            thing.
          </motion.h2>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="mailto:ajibola.ta@gmail.com"
              className="group relative inline-flex items-center gap-3 self-start rounded-full bg-acid px-8 py-4 text-base font-semibold text-ink transition-colors duration-300 hover:bg-paper"
              data-cursor="hover"
            >
              ajibola.ta@gmail.com
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            </a>
          </motion.div>

          <div className="mt-20 flex flex-col gap-6 border-t border-line pt-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Taiwo Ajibola — Product Manager.</p>
            <div className="flex items-center gap-5">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer noopener"
                className="underline-link transition-colors hover:text-paper"
                data-cursor="hover"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer noopener"
                className="underline-link transition-colors hover:text-paper"
                data-cursor="hover"
              >
                GitHub
              </a>
              <a
                href="mailto:ajibola.ta@gmail.com"
                className="underline-link transition-colors hover:text-paper"
                data-cursor="hover"
              >
                Email
              </a>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
                className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-widest text-paper transition-colors duration-300 hover:border-acid hover:text-acid"
                data-cursor="hover"
              >
                Back to top ↑
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden" aria-hidden>
        <div
          className="marquee-track whitespace-nowrap font-display text-[16vw] font-bold leading-none text-paper/[0.04]"
          style={{ "--marquee-speed": "40s" } as React.CSSProperties}
        >
          <span>TAIWO AJIBOLA — PRODUCT MANAGER —&nbsp;</span>
          <span>TAIWO AJIBOLA — PRODUCT MANAGER —&nbsp;</span>
          <span>TAIWO AJIBOLA — PRODUCT MANAGER —&nbsp;</span>
          <span>TAIWO AJIBOLA — PRODUCT MANAGER —&nbsp;</span>
        </div>
      </div>
    </footer>
  );
}