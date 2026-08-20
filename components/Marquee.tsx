"use client";

import type { CSSProperties } from "react";

export function Marquee({
  items,
  speed = 26,
  reverse = false,
  className = "",
  tag = "span",
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
  className?: string;
  tag?: "span" | "a";
}) {
  const content = [...items, ...items];
  const El = tag as "span";

  return (
    <div
      className={`relative overflow-hidden py-5 ${className}`}
      aria-hidden
      style={{ "--marquee-speed": `${speed}s` } as CSSProperties}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div
        className={`marquee-track flex w-max items-center gap-0 whitespace-nowrap ${
          reverse ? "marquee-track-reverse" : ""
        }`}
      >
        {content.map((item, i) => (
          <El
            key={i}
            className="flex items-center text-lg font-medium text-paper/80 sm:text-xl"
          >
            <span className="px-6">{item}</span>
            <span className="text-acid">✦</span>
          </El>
        ))}
      </div>
    </div>
  );
}