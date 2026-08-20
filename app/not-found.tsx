import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-start justify-center px-4 pt-40 sm:px-6 lg:px-8">
      <p className="font-display text-sm font-semibold text-acid">404</p>
      <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
        Page not found.
      </h1>
      <p className="mt-6 max-w-md text-lg text-mist">
        This page shipped with a broken redirect. That&apos;s a product bug — and I&apos;d file the
        defect, log the impact, and fix it before it hit QA.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-acid px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-paper"
        data-cursor="hover"
      >
        ← Back home
      </Link>
    </div>
  );
}