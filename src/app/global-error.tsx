"use client";

import { useEffect, useMemo } from "react";
import { generateTraceId, logger } from "@/lib/logger";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const traceId = useMemo(() => generateTraceId(), []);

  useEffect(() => {
    logger.traceError(
      "UI:GlobalErrorBoundary",
      "Unhandled root layout error",
      error,
      { traceId, extra: { digest: error.digest } }
    );
  }, [error, traceId]);

  const showDetails = process.env.NODE_ENV !== "production";

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#FBF6F7] px-4 py-12 text-[#2E1E24]">
        <section className="w-full max-w-lg rounded-md border border-red-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <h1 className="text-2xl font-semibold">Application Error</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#2E1E24]/75">
            {showDetails
              ? error.message
              : "An unexpected application error occurred. Please reload the page."}
          </p>
          {(traceId || error.digest) && (
            <p className="mt-3 font-mono text-xs text-[#2E1E24]/55">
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
            Reload
          </button>
        </section>
      </body>
    </html>
  );
}
