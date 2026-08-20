"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/motion";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-28 border-t border-line py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8">
        <SectionHeading
          index="(04)"
          kicker="Contact"
          title={
            <>
              Have a product bet
              <br />
              worth testing right?{" "}
              <span className="text-acid">Let&apos;s run it.</span>
            </>
          }
        />
        <Reveal delay={0.15}>
          <a
            href="mailto:ajibola.ta@gmail.com"
            data-cursor="hover"
            className="group inline-flex items-center gap-4 rounded-full bg-paper px-8 py-4 font-display text-lg font-semibold text-ink transition-colors duration-300 hover:bg-acid"
          >
            ajibola.ta@gmail.com
            <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}