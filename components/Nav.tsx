"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#process", label: "Process" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const firstLink = menuRef.current?.querySelector("a, button");
    (firstLink as HTMLElement | null)?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary"
          className={`mt-4 flex w-full items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 ${
            scrolled || open
              ? "border-line bg-ink/80 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <Link
            href="/"
            className="group flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold tracking-tight"
            data-cursor="hover"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-acid transition-transform duration-300 group-hover:scale-125" />
            <span>Taiwo Ajibola</span>
            <span className="hidden text-mist sm:inline">· PM</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-full px-4 py-2 text-sm text-mist transition-colors duration-200 hover:text-paper"
                data-cursor="hover"
              >
                {l.label}
              </a>
            ))}
            <a
              href="mailto:ajibola.ta@gmail.com"
              className="ml-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-ink transition-all duration-300 hover:bg-acid"
              data-cursor="hover"
            >
              Hire me
            </a>
          </div>

          <button
            ref={triggerRef}
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-paper md:hidden"
            data-cursor="hover"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-px w-full bg-paper transition-all duration-300 ${
                  open ? "top-1/2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px w-full bg-paper transition-all duration-300 ${
                  open ? "bottom-auto top-1/2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </nav>
      </div>

      {/* Progress bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-acid via-ice to-ember"
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-0 z-40 bg-ink/60 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              ref={menuRef}
              role="dialog"
              aria-label="Site menu"
              initial={{ y: -16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-4 top-[4.5rem] z-50 rounded-3xl border border-line bg-coal p-6 md:hidden"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {links.map((l, i) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-2xl font-semibold tracking-tight text-paper transition-colors hover:bg-ash"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href="mailto:ajibola.ta@gmail.com"
                  onClick={() => setOpen(false)}
                  className="mt-4 rounded-2xl bg-acid px-4 py-3 text-center text-lg font-semibold text-ink"
                >
                  Hire me
                </a>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}