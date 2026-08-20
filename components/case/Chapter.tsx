"use client";

import { motion } from "framer-motion";
import type { Chapter as ChapterType } from "@/data/projects";

const EASE = [0.22, 1, 0.36, 1] as const;

function Block({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function Table({ chapter, accent }: { chapter: ChapterType; accent: string }) {
  if (!chapter.table) return null;
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      {chapter.tableTitle && (
        <div className="border-b border-line bg-coal/80 px-5 py-3 text-sm font-semibold text-paper">
          {chapter.tableTitle}
        </div>
      )}
      <div className="overflow-x-auto" role="table" aria-label={chapter.tableTitle}>
        {chapter.tableHead && (
          <div role="row" className="flex border-b border-line bg-ink/60">
            {chapter.tableHead.map((h) => (
              <div
                key={h}
                role="columnheader"
                className="flex-1 px-5 py-3 text-xs font-semibold uppercase tracking-widest text-mist first:min-w-[42%]"
              >
                {h}
              </div>
            ))}
          </div>
        )}
        {chapter.table.map((row, i) => (
          <motion.div
            key={i}
            role="row"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: EASE }}
            className={`flex border-b border-line last:border-b-0 ${
              i % 2 ? "bg-coal/40" : "bg-ink/40"
            }`}
          >
            {row.cell.map((c, j) => (
              <div
                key={j}
                role="cell"
                className={`flex-1 px-5 py-4 text-sm leading-relaxed first:font-semibold first:text-paper ${
                  j > 0 ? "text-mist" : ""
                }`}
                style={j === 0 && i === 0 && chapter.tableHead ? { color: accent } : undefined}
              >
                {c}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Bullets({ bullets, accent }: { bullets: { title: string; body: string }[]; accent: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {bullets.map((b, i) => (
        <Block key={b.title} delay={Math.min(i * 0.06, 0.24)}>
          <div className="h-full rounded-2xl border border-line bg-coal/60 p-6">
            <h4 className="flex items-start gap-2.5 font-display text-base font-semibold text-paper">
              <span aria-hidden className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: accent }} />
              {b.title}
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-mist">{b.body}</p>
          </div>
        </Block>
      ))}
    </div>
  );
}

export function Chapter({ chapter, accent, id }: { chapter: ChapterType; accent: string; id: string }) {
  return (
    <section
      id={id}
      className="scroll-mt-32 border-t border-line py-16 first:border-t-0 sm:py-20"
      aria-labelledby={`${id}-title`}
    >
      <Block>
        <div className="flex items-center gap-4">
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest"
            style={{ background: `${accent}1A`, color: accent }}
          >
            {chapter.kicker}
          </span>
        </div>
        <h2
          id={`${id}-title`}
          className="mt-5 max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight text-paper sm:text-4xl lg:text-5xl"
        >
          {chapter.title}
        </h2>
      </Block>

      {chapter.lead && (
        <Block delay={0.08}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/90">{chapter.lead}</p>
        </Block>
      )}

      {chapter.quote && (
        <Block delay={0.1}>
          <figure className="my-10 border-l-2 pl-6 sm:pl-8" style={{ borderColor: accent }}>
            <blockquote className="font-display text-xl font-medium leading-snug text-paper sm:text-2xl">
              “{chapter.quote}”
            </blockquote>
            {chapter.quoteBy && (
              <figcaption className="mt-3 text-sm text-mist">— {chapter.quoteBy}</figcaption>
            )}
          </figure>
        </Block>
      )}

      {chapter.paragraphs?.map((p, i) => (
        <Block key={i} delay={0.08}>
          <p className={`max-w-2xl leading-relaxed text-mist ${i === 0 ? "mt-6" : "mt-4"}`}>{p}</p>
        </Block>
      ))}

      {chapter.pills && (
        <Block delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {chapter.pills.map((p) => (
              <span key={p} className="rounded-full border border-line bg-coal/60 px-3.5 py-1.5 text-sm text-paper/80">
                {p}
              </span>
            ))}
          </div>
        </Block>
      )}

      {chapter.table && (
        <div className="mt-10">
          <Table chapter={chapter} accent={accent} />
        </div>
      )}

      {chapter.bullets && (
        <div className="mt-10">
          <Bullets bullets={chapter.bullets} accent={accent} />
        </div>
      )}
    </section>
  );
}