"use client";

import { FormEvent, KeyboardEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { ADMIN_EMAIL } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { logger } from "@/lib/logger";

function MakeupGirlEmblem() {
  return (
    <div className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF7F9] via-[#F9DCE4] to-[#E8AABD] p-[2px] shadow-[0_12px_30px_rgba(159,76,100,0.28),inset_0_2px_4px_rgba(255,255,255,0.9)] transition-transform duration-300 hover:scale-105">
      <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-white/95 via-[#FFF6F8] to-[#FCE5EC] shadow-inner">
        <svg
          viewBox="0 0 64 64"
          className="h-12 w-12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Flowing hair */}
          <path
            d="M17 31C16 19.5 23 12 32 12C41 12 48 19.5 47 31C47.5 38 44.5 44 41 46.5C39.5 40 39 34 39 28.5C36.5 25 27.5 25 25 28.5C25 34 24.5 40 23 46.5C19.5 44 16.5 38 17 31Z"
            fill="#3A242B"
          />
          {/* Face */}
          <path
            d="M22.5 28.5C22.5 22.5 26.8 18.5 32 18.5C37.2 18.5 41.5 22.5 41.5 28.5C41.5 35.5 37.2 42 32 42C26.8 42 22.5 35.5 22.5 28.5Z"
            fill="#FDE7E3"
            stroke="#9F4C64"
            strokeWidth="1.4"
          />
          {/* Winged eyes & lashes */}
          <path
            d="M25.5 28.5C26.6 27.3 28.4 27.3 29.5 28.5"
            stroke="#3A242B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M34.5 28.5C35.6 27.3 37.4 27.3 38.5 28.5"
            stroke="#3A242B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Rosy blush */}
          <circle cx="26.2" cy="32.2" r="2.1" fill="#F29BB2" fillOpacity="0.45" />
          <circle cx="37.8" cy="32.2" r="2.1" fill="#F29BB2" fillOpacity="0.45" />
          {/* Glossy lips */}
          <path
            d="M29.2 35.8C30.1 35.1 31.1 35.2 32 35.7C32.9 35.2 33.9 35.1 34.8 35.8C34 37.3 32.9 37.9 32 37.9C31.1 37.9 30 37.3 29.2 35.8Z"
            fill="#B54967"
          />
          {/* Makeup brush */}
          <path
            d="M44.5 47.5L53.5 34.5"
            stroke="#C96F86"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M52.2 33.4L56.2 29.5C57.1 31.2 56.6 33.6 54.8 35.4L52.2 33.4Z"
            fill="#9F4C64"
          />
          {/* Sparkle */}
          <path
            d="M14 18L15.1 20.9L18 22L15.1 23.1L14 26L12.9 23.1L10 22L12.9 20.9L14 18Z"
            fill="#C96F86"
          />
        </svg>
        <span className="pointer-events-none absolute inset-x-3 top-1.5 h-4 rounded-full bg-gradient-to-b from-white/85 to-transparent" />
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isAuthorizedEmail = email.trim().toLowerCase() === ADMIN_EMAIL;

  useEffect(() => {
    router.prefetch("/admin");
  }, [router]);

  function handlePasswordKeyEvent(event: KeyboardEvent<HTMLInputElement>) {
    if (typeof event.getModifierState === "function") {
      setCapsLockOn(event.getModifierState("CapsLock"));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!isAuthorizedEmail) {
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
        setIsSubmitting(false);
        return;
      }

      router.replace("/admin");
    } catch (caught) {
      const traceId = logger.traceError("AdminLogin:SignIn", "Unexpected sign-in error", caught);
      setError(`Unable to sign in right now (Trace: ${traceId}). Please try again.`);
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF6F8] via-[#FDECEF] to-[#F3D2DC] px-4 py-12">
      {/* Ambient glossy background orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-gradient-to-br from-[#F7B8CA]/55 to-[#FFF5F7]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-gradient-to-tl from-[#C96F86]/35 via-[#F4C4D3]/45 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-white/60 blur-3xl"
      />

      <section className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-7 shadow-[0_24px_70px_rgba(110,43,62,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl sm:p-9">
        {/* Top glossy sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/80 via-white/30 to-transparent"
        />

        {/* Header with Makeup Girl Emblem */}
        <div className="relative text-center">
          <MakeupGirlEmblem />

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E8AABD]/50 bg-gradient-to-r from-[#FFF5F7] to-[#FCE8EE] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9F4C64] shadow-sm">
            <Sparkles className="h-3 w-3" />
            <span>GoldenBrush by Sumita</span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-espresso">
            Admin Studio Login
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-espresso/70">
            Sign in to manage your bridal portfolio, profile, and studio settings.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative mt-7 space-y-5">
          {/* Email Field */}
          <div className="group">
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.12em] text-espresso transition-colors group-focus-within:text-[#9F4C64]"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9F4C64]/70 transition-colors group-focus-within:text-[#9F4C64]"
                aria-hidden="true"
              />
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                placeholder="Enter admin email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError("");
                }}
                className="w-full rounded-xl border border-[#E6C5CF] bg-white/90 py-3.5 pl-10 pr-4 text-sm font-medium text-espresso shadow-[inset_0_1px_2px_rgba(58,36,43,0.06)] outline-none transition-all duration-200 placeholder:text-espresso/40 hover:border-[#C96F86] focus:border-[#9F4C64] focus:bg-white focus:ring-4 focus:ring-[#9F4C64]/15"
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="group">
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="admin-password"
                className="text-xs font-bold uppercase tracking-[0.12em] text-espresso transition-colors group-focus-within:text-[#9F4C64]"
              >
                Password
              </label>
              {capsLockOn && (
                <span className="text-[11px] font-semibold text-amber-700">
                  Caps Lock is on
                </span>
              )}
            </div>
            <div className="relative">
              <Lock
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9F4C64]/70 transition-colors group-focus-within:text-[#9F4C64]"
                aria-hidden="true"
              />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (error) setError("");
                }}
                onKeyUp={handlePasswordKeyEvent}
                onKeyDown={handlePasswordKeyEvent}
                className="w-full rounded-xl border border-[#E6C5CF] bg-white/90 py-3.5 pl-10 pr-11 text-sm font-medium text-espresso shadow-[inset_0_1px_2px_rgba(58,36,43,0.06)] outline-none transition-all duration-200 placeholder:text-espresso/40 hover:border-[#C96F86] focus:border-[#9F4C64] focus:bg-white focus:ring-4 focus:ring-[#9F4C64]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-espresso/55 transition-colors hover:bg-[#FCE8EE] hover:text-[#9F4C64] focus:outline-none focus:ring-2 focus:ring-[#9F4C64]/30"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/95 px-3.5 py-3 text-sm font-medium text-red-800 shadow-sm"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {/* Glossy Interactive Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-[#9F4C64] via-[#B45872] to-[#873D54] px-4 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_10px_24px_rgba(159,76,100,0.35),inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(159,76,100,0.45)] active:translate-y-0 disabled:cursor-wait disabled:opacity-65 disabled:hover:translate-y-0"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
            <span className="relative inline-flex items-center justify-center gap-2">
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to Studio
                  <Sparkles className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-12" />
                </>
              )}
            </span>
          </button>
        </form>

        <div className="relative mt-6 border-t border-[#E8AABD]/30 pt-4 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9F4C64] transition-colors hover:text-[#7E374C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to GoldenBrush website
          </Link>
        </div>
      </section>
    </main>
  );
}
