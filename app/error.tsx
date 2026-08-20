"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-start justify-center px-4 pt-40 sm:px-6 lg:px-8">
      <p className="font-display text-sm font-semibold text-ember">Something broke</p>
      <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
        Production incident.
      </h1>
      <p className="mt-6 max-w-md text-lg text-mist">
        Same protocol as any launch: reproduce, triage, fix, verify green, redeploy.
        Let&apos;s retry that render.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-acid px-7 py-3.5 font-semibold text-ink transition-colors duration-300 hover:bg-paper"
        data-cursor="hover"
      >
        Retry ↻
      </button>
    </div>
  );
}