"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { Stagger, itemVariants, Reveal } from "@/components/motion";
import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "Problem",
    desc: "Observe the field, run the competitive matrix, and find the unowned middle of the user's job.",
    tags: ["Discovery", "Personas", "Whitespace"],
  },
  {
    n: "02",
    title: "Strategy",
    desc: "Score options with RICE, frame with Kano, and commit to the bet — including what we deliberately don't build.",
    tags: ["RICE", "Kano", "Trade-offs"],
  },
  {
    n: "03",
    title: "Prototype",
    desc: "AI-accelerated mockups carry the spec — flows, hierarchy, edge cases, and payloads in one editable artifact.",
    tags: ["Flows", "Edge cases", "Design systems"],
  },
  {
    n: "04",
    title: "Ship & Verify",
    desc: "Specs hand straight to engineering and QA. Every release closes on metrics, not intentions.",
    tags: ["Handoff", "Test suites", "0 criticals"],
  },
];

export function Process() {
  return (
    <section id="process" className="scroll-mt-28 border-t border-line py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="(03)"
            kicker="Process"
            title={
              <>
                Problem → prototype →{" "}
                <span className="text-acid">verifiable ship.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-mist">
              The loop that got all three products to production — compressed with
              AI-accelerated prototyping, never AI-authored strategy.
            </p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          {steps.map((s) => (
            <motion.div
              key={s.n}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-2xl border border-line bg-coal/60 p-6 transition-colors duration-300 hover:border-acid/40"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute -right-3 -top-6 font-display text-[5rem] font-bold leading-none text-paper/[0.05] transition-colors duration-300 group-hover:text-acid/10"
              >
                {s.n}
              </span>
              <span className="font-display text-sm font-bold text-acid">{s.n}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-paper">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{s.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-mist">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}