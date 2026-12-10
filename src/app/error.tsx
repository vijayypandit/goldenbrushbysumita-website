"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import { generateTraceId, logger } from "@/lib/logger";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const traceId = useMemo(() => generateTraceId(), []);

  useEffect(() => {
    logger.traceError(
      "UI:RouteErrorBoundary",
      "Unhandled route error",
      error,
      { traceId, extra: { digest: error.digest } }
    );
  }, [error, traceId]);

  const showDetails = process.env.NODE_ENV !== "production";

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#FBF6F7] px-4 py-16">
      <section className="w-full max-w-lg rounded-md border border-gold/30 bg-white p-6 text-center shadow-sm sm:p-8">
        <h1 className="font-serif text-2xl text-espresso">Something went wrong</h1>
        <p className="mt-3 text-sm leading-relaxed text-espresso/70">
          {showDetails
            ? error.message
            : "We encountered an unexpected issue loading this page. Please try again."}
        </p>
        {(traceId || error.digest) && (
          <p className="mt-3 font-mono text-xs text-espresso/55">
            {traceId ? `Trace: ${traceId}` : ""}
            {traceId && error.digest ? " • " : ""}
            {error.digest ? `Digest: ${error.digest}` : ""}
          </p>
        )}
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-sm bg-[#9F4C64] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#873D54]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="rounded-sm border border-gold/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-espresso hover:bg-[#FBF6F7]"
          >
            Go home
          </Link>
        </div>
      </section>
    </main>
  );
}
