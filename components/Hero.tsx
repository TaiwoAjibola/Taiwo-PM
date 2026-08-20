"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CountUp } from "@/components/CountUp";

const roles = [
  "Product Manager",
  "Product Designer",
  "Builder",
  "AI-augmented shipper",
];

const stats = [
  { value: 3, suffix: "", label: "products shipped to production" },
  { value: 23, suffix: "+", label: "features delivered end-to-end" },
  { value: 45, suffix: "/45", label: "tests green across launches" },
  { value: 0, suffix: "", label: "critical defects at release" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function Word({ children, index }: { children: React.ReactNode; index: number }) {
  const reduce = useReducedMotion();
  return (
    <span className="inline-block overflow-hidden pb-1 align-bottom">
      <motion.span
        className="inline-block"
        initial={reduce ? false : { y: "115%", rotate: 4 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{
          duration: 0.9,
          delay: 0.35 + index * 0.07,
          ease: EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      2400
    );
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-40">
      {/* background */}
      <div className="pointer-events-none absolute inset-0 grid-lines" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "conic-gradient(from 90deg, #D6FF3F, #6EE7FF, #FF5C38, #D6FF3F)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink"
      />

      {/* rotating badge */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.4, ease: EASE }}
        className="absolute right-6 top-28 hidden lg:block"
        aria-hidden
      >
        <div className="relative flex h-32 w-32 items-center justify-center">
          <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full">
            <defs>
              <path id="circlePath" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text className="fill-paper/60 text-[8.5px] uppercase tracking-[3px]">
              <textPath href="#circlePath">
                product · craft · ship · repeat ·
              </textPath>
            </text>
          </svg>
          <span className="text-2xl">✦</span>
        </div>
      </motion.div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* status pill */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-line bg-ink/60 px-4 py-2 text-sm text-mist backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
          </span>
          Available for product roles · Q3 2026
        </motion.div>

        <h1 className="font-display font-semibold leading-[0.9] tracking-tighter">
          <span className="block text-5xl sm:text-7xl lg:text-8xl xl:text-[9rem]">
            <Word index={0}>Taiwo</Word>{" "}
            <Word index={1}>
              <span className="text-outline">Ajibola</span>
            </Word>
          </span>
          <span className="mt-4 block text-2xl sm:text-4xl lg:text-5xl">
            I&apos;m a{" "}
            <span className="relative inline-flex h-[1.3em] items-center overflow-hidden align-bottom text-acid">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={reduce ? false : { y: "90%" }}
                  animate={{ y: 0 }}
                  exit={reduce ? undefined : { y: "-90%" }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="whitespace-nowrap"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-mist sm:text-xl"
        >
          I ship products that own the{" "}
          <span className="text-paper">middle of the deal</span>, the{" "}
          <span className="text-paper">integrity of the numbers</span>, and the{" "}
          <span className="text-paper">promise of follow-through</span> — taking
          strategy to production with designs, specs, and pixels intact.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-acid px-7 py-3.5 text-base font-semibold text-ink transition-colors duration-300 hover:bg-paper"
            data-cursor="hover"
          >
            See the work
            <span aria-hidden className="transition-transform duration-300 group-hover:-rotate-45">
              ↓
            </span>
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line px-7 py-3.5 text-base font-medium text-paper transition-colors duration-300 hover:border-acid hover:text-acid"
            data-cursor="hover"
          >
            Say hello
          </a>
        </motion.div>

        {/* stat strip */}
        <motion.dl
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25, ease: EASE }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col bg-ink/80 px-6 py-6 backdrop-blur transition-colors duration-300 hover:bg-coal"
            >
              <dt className="order-2 mt-2 block text-sm text-mist">{s.label}</dt>
              <dd className="order-1 font-display text-4xl font-semibold tracking-tight text-paper">
                <CountUp end={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="mt-12 flex justify-center"
        aria-hidden
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-line pt-2">
          <span className="scroll-dot h-1.5 w-1.5 rounded-full bg-paper/70" />
        </div>
      </motion.div>
    </section>
  );
}