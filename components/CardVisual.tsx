"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/data/projects";

function InvoiceArt({ color }: { color: string }) {
  return (
    <div className="flex h-full w-full gap-4 p-6 sm:p-8">
      <div className="flex w-24 flex-col gap-3">
        <div className="h-3 w-14 rounded-full" style={{ background: color }} />
        {[80, 60, 72, 48].map((w, i) => (
          <div key={i} className="h-2 rounded-full bg-white/10" style={{ width: `${w}%` }} />
        ))}
      </div>
      <div className="flex flex-1 flex-col rounded-2xl border border-white/10 bg-ink/70 p-5">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-widest text-mist">Invoice #0042</div>
          <span className="rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase" style={{ background: `${color}22`, color }}>
            Negotiating
          </span>
        </div>
        <div className="mt-4 space-y-2">
          {[92, 74, 58].map((w, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-white/5 bg-white/5 px-3 py-2">
              <div className="h-1.5 w-14 rounded-full bg-white/15 sm:w-20" />
              <div className="h-1.5 w-8 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-end justify-between border-t border-white/10 pt-4">
          <div className="text-[10px] text-mist">Counter-offer sent</div>
          <div className="font-display text-xl font-semibold" style={{ color }}>
            ₦485,000
          </div>
        </div>
      </div>
    </div>
  );
}

function TimerArt({ color }: { color: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center gap-6 p-6 sm:p-8">
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border" style={{ borderColor: `${color}55` }}>
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="50" cy="50" r="44" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round"
            strokeDasharray="276" strokeDashoffset="90"
          />
        </svg>
        <div className="text-center">
          <div className="font-display text-2xl font-semibold text-paper">28:14</div>
          <div className="text-[10px] uppercase tracking-widest text-mist">focus</div>
        </div>
      </div>
      <div className="hidden flex-col gap-3 sm:flex">
        <div className="rounded-2xl border border-white/10 bg-ink/70 px-4 py-3">
          <div className="text-[9px] uppercase tracking-widest text-mist">06:00 · local</div>
          <div className="mt-1 text-sm font-medium text-paper">Study — Bible track</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-ink/70 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
            <div className="text-[9px] uppercase tracking-widest text-mist">sent: 1 · emailsSent: 1</div>
          </div>
          <div className="mt-1 text-sm font-medium text-paper">Reminder verified ✓</div>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-mist">
          <span className="rounded-full border border-white/10 px-2 py-0.5">🔥 12-day streak</span>
          <span className="rounded-full border border-white/10 px-2 py-0.5">48 min / wk</span>
        </div>
      </div>
    </div>
  );
}

function LedgerArt({ color }: { color: string }) {
  return (
    <div className="flex h-full w-full gap-4 p-6 sm:p-8">
      <div className="flex w-24 flex-col gap-2">
        <div className="mb-2 h-4 w-16 rounded-full" style={{ background: color }} />
        {["Construction", "Finance", "Procurement", "Payroll", "Storefront"].map((m, i) => (
          <div key={m} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-2 rounded-full bg-white/10" style={{ width: `${[70, 88, 60, 76, 52][i]}%` }} />
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col rounded-2xl border border-white/10 bg-ink/70 p-5">
        <div className="flex items-center justify-between">
          <div className="text-[10px] uppercase tracking-widest text-mist">Journal · Financial Posting</div>
          <span className="rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase" style={{ background: `${color}22`, color }}>
            Auditable
          </span>
        </div>
        <div className="mt-3 space-y-1.5 text-[10px]">
          {[
            ["DR 5100 · Labour (gross)", "₦84,000"],
            ["CR 2140 · PAYE", "₦20,160"],
            ["CR 1110 · Cash (net)", "₦63,840"],
          ].map(([l, v]) => (
            <div key={l} className="flex items-center justify-between rounded-md border border-white/5 bg-white/5 px-2.5 py-1.5">
              <span className="text-mist">{l}</span>
              <span className="font-medium text-paper">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-3">
          <div className="text-[9px] uppercase tracking-widest text-mist">Debits = Credits</div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold" style={{ color }}>
            <span aria-hidden>✓</span> Entry is balanced
          </div>
        </div>
      </div>
    </div>
  );
}

function Art({ project }: { project: Project }) {
  switch (project.slug) {
    case "sabiquot":
      return <InvoiceArt color={project.color} />;
    case "buildos":
      return <LedgerArt color={project.color} />;
    default:
      return <TimerArt color={project.color} />;
  }
}

export function CardVisual({ project, index }: { project: Project; index: string }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-coal">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: project.color }}
        aria-hidden
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <Art project={project} />
      </motion.div>
      <span
        aria-hidden
        className="absolute right-3 top-1 font-display text-xs font-bold tracking-widest"
        style={{ color: project.color }}
      >
        {index}
      </span>
    </div>
  );
}