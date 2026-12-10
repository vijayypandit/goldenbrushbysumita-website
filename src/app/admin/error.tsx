"use client";

import { useEffect, useMemo } from "react";
import { generateTraceId, logger } from "@/lib/logger";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const traceId = useMemo(() => generateTraceId(), []);

  useEffect(() => {
    logger.traceError(
      "UI:AdminErrorBoundary",
      "Unhandled admin dashboard error",
      error,
      { traceId, extra: { digest: error.digest } }
    );
  }, [error, traceId]);

  const showDetails = process.env.NODE_ENV !== "production";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FBF6F7] px-4 py-12">
      <section className="w-full max-w-xl rounded-md border border-red-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="font-serif text-2xl text-espresso">Dashboard couldn’t load</h1>
        <p className="mt-3 text-sm leading-relaxed text-espresso/70">
          {showDetails
            ? error.message
            : "An unexpected error occurred while loading the admin dashboard."}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-espresso/70">
          Confirm that the SQL migration in <code>supabase/migrations</code> has
          been run in the correct Supabase project and that the bucket{" "}
          <code>portfolio_images</code> exists.
        </p>
        {(traceId || error.digest) && (
          <p className="mt-3 font-mono text-xs text-espresso/55">
            {traceId ? `Trace: ${traceId}` : ""}
            {traceId && error.digest ? " • " : ""}
            {error.digest ? `Digest: ${error.digest}` : ""}
          </p>
        )}
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-sm bg-[#9F4C64] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#873D54]"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
