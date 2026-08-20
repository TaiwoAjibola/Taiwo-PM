"use client";

import { projects } from "@/data/projects";
import { WorkCard } from "@/components/WorkCard";
import { SectionHeading } from "@/components/SectionHeading";
import { Stagger, itemVariants, Reveal } from "@/components/motion";
import { motion } from "framer-motion";

export function Work() {
  return (
    <section id="work" className="relative mx-auto max-w-7xl scroll-mt-28 px-4 py-28 sm:px-6 lg:px-8">
      <SectionHeading
        index="(01)"
        kicker="Selected Work"
        title={
          <>
            Three products.
            <br />
            Three different bets on{" "}
            <span className="text-acid">what wins.</span>
          </>
        }
      />

      <Stagger className="mt-16 grid gap-8 lg:grid-cols-3" gap={0.12}>
        {projects.map((p) => (
          <motion.div key={p.slug} variants={itemVariants}>
            <WorkCard project={p} />
          </motion.div>
        ))}
      </Stagger>

      <Reveal delay={0.1} className="mt-10">
        <p className="max-w-2xl text-sm leading-relaxed text-mist">
          Each case study is written the way product decisions should be: the problem,
          the trade-offs I made, how design + AI prototyping de-risked execution, and the
          metrics that prove it. Scroll inside each story for the full breakdown.
        </p>
      </Reveal>
    </section>
  );
}