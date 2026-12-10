"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ADMIN_EMAIL } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { logger } from "@/lib/logger";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setError("This email is not authorized for the GoldenBrush dashboard.");
      return;
    }

    setIsSubmitting(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        logger.warn("AdminLogin:SignIn", "Admin sign-in rejected", signInError.message);
        setError(signInError.message);
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch (caught) {
      const traceId = logger.traceError("AdminLogin:SignIn", "Unexpected sign-in error", caught);
      setError(`Unable to sign in right now (Trace: ${traceId}). Please try again.`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#FFF7F9] via-ivory to-[#F4E2E7] px-4 py-12">
      <section className="w-full max-w-md rounded-lg border border-gold/25 bg-white/95 p-7 shadow-xl sm:p-9">
        <Link
          href="/"
          className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark"
        >
          GoldenBrush by Sumita
        </Link>
        <h1 className="mt-4 font-serif text-3xl text-espresso">Admin sign in</h1>
        <p className="mt-2 text-sm leading-relaxed text-espresso/65">
          Sign in with the invited administrator account to manage the website.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-sm border border-gold/30 bg-white px-3.5 py-3 text-sm text-espresso outline-none focus:border-gold-dark focus:ring-2 focus:ring-gold/20"
            />
          </div>
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-sm border border-gold/30 bg-white px-3.5 py-3 text-sm text-espresso outline-none focus:border-gold-dark focus:ring-2 focus:ring-gold/20"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-sm bg-red-50 px-3 py-2 text-sm text-red-800">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-sm bg-[#9F4C64] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#873D54] disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <Link
          href="/"
          className="mt-6 inline-block text-xs font-medium text-gold-dark underline underline-offset-4"
        >
          Return to website
        </Link>
      </section>
    </main>
  );
}
