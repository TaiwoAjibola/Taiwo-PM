"use client";

import { SectionHeading, Magnetic } from "@/components/SectionHeading";
import { Reveal, Stagger, itemVariants } from "@/components/motion";
import { motion } from "framer-motion";

const principles = [
  {
    title: "Find the unowned middle",
    body: "Incumbents promise speed; I look for the phase of the job nobody handles — negotiation, ledger integrity, follow-through.",
  },
  {
    title: "Design the behavior, not the screens",
    body: "Every flow is Trigger → Action → Response → Decision → Outcome, with edges and empties decided before code exists.",
  },
  {
    title: "Let mockups carry the spec",
    body: "Interactive prototypes are rendered requirements — flows, payloads, and edge cases live in the artifact stakeholders actually review.",
  },
  {
    title: "Ship only what you can verify",
    body: "Metrics are acceptance criteria: user-timed flows, green test suites, zero critical defects, and idempotent, measurable delivery.",
  },
];

const craft = [
  "Product Strategy",
  "Market & Competitor Analysis",
  "User Journeys & Flows",
  "UX Design",
  "AI-Accelerated Prototyping",
  "Design Systems",
  "Spec-to-Engineering Handoff",
  "Functional Prototypes",
];

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-28 border-t border-line py-28"
    >
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-acid/5 blur-[120px]" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              index="(02)"
              kicker="About"
              title={
                <>
                  PM who thinks like a{" "}
                  <span className="text-acid">designer</span>, ships like an{" "}
                  <span className="text-acid">engineer</span>.
                </>
              }
            />
            <Reveal delay={0.15}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                I bridge strategy and execution: I validate the gap, make the product
                decision, design the experience, and carry it all the way to a verifiable
                production launch — solo when the bet is small enough.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-wrap gap-2">
                {craft.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-line px-3.5 py-1.5 text-sm text-mist transition-colors duration-200 hover:border-acid/60 hover:text-paper"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <Stagger className="flex flex-col gap-4" gap={0.1}>
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                variants={itemVariants}
                className="group rounded-2xl border border-line bg-coal/60 p-6 transition-colors duration-300 hover:border-acid/40 sm:p-8"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-sm font-bold text-acid">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                    {p.title}
                  </h3>
                </div>
                <p className="mt-3 pl-9 text-base leading-relaxed text-mist">{p.body}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}