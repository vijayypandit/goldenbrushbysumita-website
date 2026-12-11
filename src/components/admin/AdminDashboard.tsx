"use client";

import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlignLeft,
  Clock,
  Facebook,
  Hash,
  Images,
  Instagram,
  Link2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserRound,
  Youtube,
} from "lucide-react";
import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { PortfolioRow, SiteProfileRow } from "@/lib/supabase/database.types";
import { logger } from "@/lib/logger";
import { ADMIN_EMAIL, PORTFOLIO_BUCKET } from "@/lib/supabase/config";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

const CATEGORIES: PortfolioRow["category"][] = [
  "Bridal",
  "Party",
  "Engagement",
  "Traditional",
  "Model",
];
const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const PORTFOLIO_PAGE_SIZE = 6;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const BUSINESS_HOUR_OPTIONS = [
  "Mon – Sun: By Appointment",
  "Mon – Sat: 9:00 AM – 6:00 PM",
  "Mon – Fri: 10:00 AM – 6:00 PM",
  "Tue – Sun: 10:00 AM – 7:00 PM",
];

function getImageExtension(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  if (extension && ["jpg", "jpeg", "png", "webp"].includes(extension)) {
    return extension === "jpeg" ? "jpg" : extension;
  }
  return file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
}

async function validateImage(file: unknown): Promise<void> {
  if (!(file instanceof Blob)) {
    throw new Error("Choose a valid image file.");
  }
  if (file.size === 0) {
    throw new Error("The selected image is empty.");
  }
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Choose a JPG, PNG, or WebP image.");
  }
  if (file.size > MAX_IMAGE_SIZE) {
    throw new Error("Images must be 10 MB or smaller.");
  }

  const signature = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const isPng =
    signature.length >= 8 &&
    signature[0] === 0x89 &&
    signature[1] === 0x50 &&
    signature[2] === 0x4e &&
    signature[3] === 0x47 &&
    signature[4] === 0x0d &&
    signature[5] === 0x0a &&
    signature[6] === 0x1a &&
    signature[7] === 0x0a;
  const isJpeg =
    signature.length >= 3 &&
    signature[0] === 0xff &&
    signature[1] === 0xd8 &&
    signature[2] === 0xff;
  const isWebp =
    signature.length >= 12 &&
    String.fromCharCode(...signature.slice(0, 4)) === "RIFF" &&
    String.fromCharCode(...signature.slice(8, 12)) === "WEBP";

  if (!isPng && !isJpeg && !isWebp) {
    throw new Error("The selected file is not a valid JPG, PNG, or WebP image.");
  }
}

function getStoragePath(publicUrl: string) {
  const marker = `/storage/v1/object/public/${PORTFOLIO_BUCKET}/`;
  const markerIndex = publicUrl.indexOf(marker);
  return markerIndex >= 0 ? publicUrl.slice(markerIndex + marker.length) : null;
}

function sanitizePhoneDisplay(value: string) {
  const cleaned = value.replace(/[^\d+()\s-]/g, "");
  return cleaned.startsWith("+")
    ? `+${cleaned.slice(1).replace(/\+/g, "")}`
    : cleaned.replace(/\+/g, "");
}

function FieldWithIcon({
  icon: Icon,
  children,
  alignTop = false,
  iconClassName = "text-[#A06A70]",
}: {
  icon: LucideIcon;
  children: ReactNode;
  alignTop?: boolean;
  iconClassName?: string;
}) {
  return (
    <span className="relative block">
      <Icon
        aria-hidden="true"
        className={`pointer-events-none absolute left-3.5 z-10 h-4 w-4 ${iconClassName} ${
          alignTop ? "top-3.5" : "top-1/2 -translate-y-1/2"
        }`}
        strokeWidth={1.8}
      />
      {children}
    </span>
  );
}

export default function AdminDashboard({
  initialProfile,
  initialPortfolio,
}: {
  initialProfile: SiteProfileRow;
  initialPortfolio: PortfolioRow[];
}) {
  const router = useRouter();
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [profile, setProfile] = useState(initialProfile);
  const [portfolio, setPortfolio] = useState(initialPortfolio);
  const [portfolioPage, setPortfolioPage] = useState(1);
  const [portraitFile, setPortraitFile] = useState<File | null>(null);
  const [newImage, setNewImage] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [migrationProgress, setMigrationProgress] = useState("");
  const [newItem, setNewItem] = useState({
    title: "",
    category: "Bridal" as PortfolioRow["category"],
    caption: "",
    is_published: true,
  });
  const portfolioPageCount = Math.max(1, Math.ceil(portfolio.length / PORTFOLIO_PAGE_SIZE));
  const currentPortfolioPage = Math.min(portfolioPage, portfolioPageCount);
  const portfolioStartIndex = (currentPortfolioPage - 1) * PORTFOLIO_PAGE_SIZE;
  const visiblePortfolio = portfolio.slice(
    portfolioStartIndex,
    portfolioStartIndex + PORTFOLIO_PAGE_SIZE,
  );
  const pageNumbers = Array.from({ length: portfolioPageCount }, (_, index) => index + 1)
    .filter((page) =>
      page === 1 ||
      page === portfolioPageCount ||
      Math.abs(page - currentPortfolioPage) <= 1,
    );

  async function uploadImage(file: File, folder: string) {
    await validateImage(file);
    const path = `${folder}/${crypto.randomUUID()}.${getImageExtension(file)}`;
    const { error: uploadError } = await supabase.storage
      .from(PORTFOLIO_BUCKET)
      .upload(path, file, {
        cacheControl: "31536000",
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Image upload failed: ${uploadError.message}`);
    }

    return supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(path).data.publicUrl;
  }

  async function migrateLegacyImage(localUrl: string, folder: string, fileName: string) {
    if (!localUrl.startsWith("/images/")) {
      throw new Error("Only existing local site images can be migrated this way.");
    }

    const response = await fetch(localUrl);
    if (!response.ok) {
      throw new Error(`Could not read the existing image ${localUrl}.`);
    }
    const blob = await response.blob();
    await validateImage(blob);
    const extension = localUrl.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${folder}/${fileName}.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from(PORTFOLIO_BUCKET)
      .upload(path, blob, {
        cacheControl: "31536000",
        contentType: blob.type || "image/jpeg",
        upsert: true,
      });

    if (uploadError) {
      throw new Error(`Could not migrate ${localUrl}: ${uploadError.message}`);
    }

    return supabase.storage.from(PORTFOLIO_BUCKET).getPublicUrl(path).data.publicUrl;
  }

  async function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("");
    setBusy(true);

    try {
      let portraitUrl = profile.portrait_url;
      if (portraitFile) {
        portraitUrl = await uploadImage(portraitFile, "profile");
      }

      const { error: updateError } = await supabase
        .from("site_profile")
        .update({
          bio: profile.bio.trim(),
          portrait_url: portraitUrl,
          phone_display: profile.phone_display.trim(),
          phone_raw: profile.phone_raw.replace(/\D/g, ""),
          email: profile.email.trim(),
          hours: profile.hours.trim(),
          instagram_handle: profile.instagram_handle.trim(),
          instagram_url: profile.instagram_url.trim(),
          youtube_handle: profile.youtube_handle.trim(),
          youtube_url: profile.youtube_url.trim(),
          facebook_url: profile.facebook_url.trim(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", "main");

      if (updateError) {
        throw new Error(`Could not save profile: ${updateError.message}`);
      }

      setProfile({ ...profile, portrait_url: portraitUrl });
      setPortraitFile(null);
      setStatus("Profile and contact details saved.");
      router.refresh();
    } catch (caught) {
      logger.traceError("AdminDashboard:SaveProfile", "Failed to save site profile", caught);
      setError(caught instanceof Error ? caught.message : "Could not save the profile.");
    } finally {
      setBusy(false);
    }
  }

  async function handleAddItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setStatus("");

    if (!newImage) {
      setError("Choose an image for the new portfolio item.");
      return;
    }

    setBusy(true);
    let uploadedUrl = "";

    try {
      uploadedUrl = await uploadImage(newImage, "portfolio");
      const { data, error: insertError } = await supabase
        .from("portfolio_items")
        .insert({
          title: newItem.title.trim(),
          category: newItem.category,
          image_url: uploadedUrl,
          caption: newItem.caption.trim(),
          is_published: newItem.is_published,
          sort_order: portfolio.length
            ? Math.max(...portfolio.map((item) => item.sort_order)) + 1
            : 1,
        })
        .select("*")
        .single();

      if (insertError) {
        throw new Error(`Could not add portfolio item: ${insertError.message}`);
      }

      const nextPortfolio = [...portfolio, data].sort((a, b) => a.sort_order - b.sort_order);
      setPortfolio(nextPortfolio);
      setPortfolioPage(Math.ceil(nextPortfolio.length / PORTFOLIO_PAGE_SIZE));
      setNewItem({
        title: "",
        category: "Bridal",
        caption: "",
        is_published: true,
      });
      setNewImage(null);
      setStatus("Portfolio item added.");
      router.refresh();
    } catch (caught) {
      if (uploadedUrl) {
        const path = getStoragePath(uploadedUrl);
        if (path) {
          const { error: cleanupError } = await supabase.storage
            .from(PORTFOLIO_BUCKET)
            .remove([path]);
          if (cleanupError) {
            logger.traceError("AdminDashboard:Cleanup", "Could not clean up an unused portfolio image", cleanupError);
          }
        }
      }
      logger.traceError("AdminDashboard:AddPortfolio", "Failed to add portfolio item", caught);
      setError(caught instanceof Error ? caught.message : "Could not add the portfolio item.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSaveItem(item: PortfolioRow, replacement: File | null) {
    setError("");
    setStatus("");
    setBusy(true);

    try {
      const imageUrl = replacement
        ? await uploadImage(replacement, "portfolio")
        : item.image_url;
      const { data, error: updateError } = await supabase
        .from("portfolio_items")
        .update({
          title: item.title.trim(),
          category: item.category,
          image_url: imageUrl,
          caption: item.caption.trim(),
          is_published: item.is_published,
          sort_order: item.sort_order,
          updated_at: new Date().toISOString(),
        })
        .eq("id", item.id)
        .select("*")
        .single();

      if (updateError) {
        throw new Error(`Could not save ${item.title}: ${updateError.message}`);
      }

      setPortfolio((current) =>
        current.map((existing) => (existing.id === item.id ? data : existing)),
      );
      setStatus(`Saved "${data.title}".`);
      router.refresh();
    } catch (caught) {
      logger.traceError("AdminDashboard:UpdatePortfolio", "Failed to update portfolio item", caught);
      setError(caught instanceof Error ? caught.message : "Could not save the portfolio item.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDeleteItem(item: PortfolioRow) {
    if (
      !window.confirm(
        `Remove "${item.title}" from the portfolio?\n\nThis permanently removes the portfolio entry. Its image will also be deleted if it is stored in Supabase Storage.`,
      )
    ) {
      return;
    }
    setError("");
    setStatus("");
    setBusy(true);

    try {
      const { error: deleteError } = await supabase
        .from("portfolio_items")
        .delete()
        .eq("id", item.id);

      if (deleteError) {
        throw new Error(`Could not remove ${item.title} from the portfolio: ${deleteError.message}`);
      }

      const nextPortfolio = portfolio.filter((entry) => entry.id !== item.id);
      setPortfolio(nextPortfolio);
      setPortfolioPage(
        Math.min(
          portfolioPage,
          Math.max(1, Math.ceil(nextPortfolio.length / PORTFOLIO_PAGE_SIZE)),
        ),
      );
      const path = getStoragePath(item.image_url);
      if (path) {
        const { error: storageError } = await supabase.storage
          .from(PORTFOLIO_BUCKET)
          .remove([path]);
        if (storageError) {
          setError(`The portfolio entry was removed, but its stored image could not be removed: ${storageError.message}`);
        } else {
          setStatus(`Removed "${item.title}" from the portfolio.`);
        }
      } else {
        setStatus(`Removed "${item.title}" from the portfolio.`);
      }
      router.refresh();
    } catch (caught) {
      logger.traceError("AdminDashboard:DeletePortfolio", "Failed to remove portfolio item", caught);
      setError(caught instanceof Error ? caught.message : "Could not remove the portfolio item.");
    } finally {
      setBusy(false);
    }
  }

  async function migrateLegacyImages() {
    setError("");
    setStatus("");
    setBusy(true);

    try {
      let migrated = 0;
      for (const item of portfolio.filter((entry) => entry.image_url.startsWith("/images/"))) {
        setMigrationProgress(`Migrating ${migrated + 1} of ${portfolio.filter((entry) => entry.image_url.startsWith("/images/")).length}: ${item.title}`);
        const imageUrl = await migrateLegacyImage(
          item.image_url,
          "portfolio",
          item.id,
        );
        const { error: updateError } = await supabase
          .from("portfolio_items")
          .update({ image_url: imageUrl, updated_at: new Date().toISOString() })
          .eq("id", item.id);

        if (updateError) {
          throw new Error(`Image uploaded, but ${item.title} could not be updated: ${updateError.message}`);
        }

        setPortfolio((current) =>
          current.map((entry) =>
            entry.id === item.id ? { ...entry, image_url: imageUrl } : entry,
          ),
        );
        migrated += 1;
      }

      setStatus(migrated ? `Moved ${migrated} existing portfolio images to Supabase Storage.` : "All portfolio images are already in Storage.");
      router.refresh();
    } catch (caught) {
      logger.traceError("AdminDashboard:MigratePortfolio", "Failed to migrate existing portfolio images", caught);
      setError(caught instanceof Error ? caught.message : "Could not migrate the existing images.");
    } finally {
      setBusy(false);
      setMigrationProgress("");
    }
  }

  async function migratePortrait() {
    setError("");
    setStatus("");
    setBusy(true);

    try {
      const portraitUrl = await migrateLegacyImage(
        profile.portrait_url,
        "profile",
        "portrait",
      );
      const { error: updateError } = await supabase
        .from("site_profile")
        .update({ portrait_url: portraitUrl, updated_at: new Date().toISOString() })
        .eq("id", "main");

      if (updateError) {
        throw new Error(`Portrait uploaded, but profile could not be updated: ${updateError.message}`);
      }

      setProfile((current) => ({ ...current, portrait_url: portraitUrl }));
      setStatus("Portrait moved to Supabase Storage.");
      router.refresh();
    } catch (caught) {
      logger.traceError("AdminDashboard:MigratePortrait", "Failed to migrate portrait image", caught);
      setError(caught instanceof Error ? caught.message : "Could not migrate the portrait.");
    } finally {
      setBusy(false);
    }
  }

  async function handleSignOut() {
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) {
        logger.traceError("AdminDashboard:SignOut", "Failed to sign out", signOutError);
        setError(`Could not sign out: ${signOutError.message}`);
        return;
      }
      router.replace("/admin/login");
      router.refresh();
    } catch (caught) {
      const traceId = logger.traceError("AdminDashboard:SignOut", "Unexpected sign-out error", caught);
      setError(`Could not sign out (Trace: ${traceId}). Please try again.`);
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-[#E8D8D2] bg-[#FFFCFA] py-3 pl-10 pr-3.5 text-sm text-[#402B32] shadow-[inset_0_2px_4px_rgba(87,48,57,0.06),0_2px_0_rgba(255,255,255,0.9)] outline-none transition focus:border-[#9F4C64] focus:ring-4 focus:ring-[#9F4C64]/15";
  const labelClass =
    "mb-1.5 block text-xs font-semibold text-[#573744]";
  const isPresetHours = BUSINESS_HOUR_OPTIONS.includes(profile.hours);

  return (
    <main className="min-h-screen bg-[#F7EEF0] px-4 py-7 text-[#402B32] sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <header className="relative mb-8 overflow-hidden rounded-[1.5rem] border border-[#D8C29F]/35 bg-[#352831] text-[#FFFDFC] shadow-[0_16px_40px_rgba(54,39,47,0.12)]">
          <div className="relative grid grid-cols-[96px_minmax(0,1fr)] items-center gap-x-4 gap-y-3 p-5 sm:grid-cols-[210px_minmax(0,1fr)_180px] sm:gap-6 sm:p-7">
            <Link
              href="/"
              aria-label="GoldenBrush by Sumita home"
              className="relative block h-16 w-24 overflow-hidden rounded-xl border border-[#E6D8C5] bg-[#F5EFE6] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_18px_rgba(0,0,0,0.16)] sm:h-36 sm:w-[210px]"
            >
              <Image
                src="/images/goldenbrush-luxury-beauty-logo.png"
                alt="GoldenBrush by Sumita — makeup, beauty and nails"
                fill
                sizes="(max-width: 640px) 96px, 210px"
                loading="eager"
                className="object-contain p-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
              />
            </Link>

            <div className="min-w-0">
              <p className="text-xs font-medium tracking-[0.08em] text-[#DCC7A8]">
                Your creative workspace
              </p>
              <h1 className="mt-2 font-sans text-[2rem] font-semibold leading-tight tracking-[-0.045em] text-[#FFFDFC] sm:text-5xl">
                GoldenBrush Atelier
              </h1>
              <p className="mt-1 text-sm leading-relaxed text-[#E6DCDD] sm:text-base">
                Every detail, made to feel like you.
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#E6DCDD]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCC7A8]/30 bg-white/5 px-2.5 py-1 font-semibold text-[#EAD9BE]">
                  <ShieldCheck aria-hidden="true" size={14} strokeWidth={1.8} />
                  Admin
                </span>
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <Mail aria-hidden="true" size={14} strokeWidth={1.8} />
                  <span className="truncate">{ADMIN_EMAIL}</span>
                </span>
              </p>
            </div>

            <div className="col-span-2 flex items-center justify-between border-t border-white/10 pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:justify-center sm:gap-1 sm:border-0 sm:pt-0">
              <div className="relative h-20 w-20 sm:h-36 sm:w-36">
                <Image
                  src="/images/makeup_icon_cutout.png"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 80px, 144px"
                  className="object-contain drop-shadow-[0_7px_12px_rgba(0,0,0,0.2)]"
                />
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="rounded-lg border border-white/30 bg-white/5 px-4 py-2.5 text-sm font-semibold text-[#FFFDFC] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#DCC7A8]/35"
              >
                Sign out
              </button>
            </div>
          </div>
        </header>

        {(error || status) && (
          <div
            role={error ? "alert" : "status"}
            className={`mb-6 rounded-xl border px-4 py-3 text-sm shadow-[0_3px_0_rgba(87,48,57,0.08)] ${error ? "border-red-200 bg-red-50 text-red-800" : "border-green-200 bg-green-50 text-green-800"}`}
          >
            {error || status}
          </div>
        )}

        <section className="mb-8 w-full rounded-[1.25rem] border border-[#E7D8D4] border-t-4 border-t-[#A96B70] bg-[#FFFEFC] p-5 shadow-[0_4px_0_#E5D8D4,0_14px_28px_rgba(77,39,54,0.06)] sm:p-7">
          <div className="mb-6 flex items-start gap-3 border-b border-[#EFE4DF] pb-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#E7D8D4] bg-[#F8EFF0] text-[#8D3E58] shadow-[0_2px_0_#E9D9D4]">
              <UserRound aria-hidden="true" size={19} strokeWidth={1.8} />
            </span>
            <div>
              <h2 className="font-serif text-2xl">Profile and contact details</h2>
              <p className="mt-1 text-sm text-espresso/60">
              These details are shown across the public website.
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
            <div>
              <div className="relative mb-3 aspect-[2/3] w-full max-w-[200px] overflow-hidden">
                <Image
                  src={profile.portrait_url}
                  alt="Current profile portrait"
                  fill
                  sizes="220px"
                  unoptimized
                  className="object-contain object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-2/5 bg-gradient-to-l from-[#FFFEFC] to-transparent"
                />
              </div>
              <label className={labelClass} htmlFor="portrait-file">Portrait image</label>
              <input
                id="portrait-file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setPortraitFile(event.target.files?.[0] ?? null)}
                className="block w-full text-xs text-espresso/70 file:mr-3 file:rounded-sm file:border-0 file:bg-champagne file:px-3 file:py-2 file:text-xs file:font-semibold file:text-espresso"
              />
              {profile.portrait_url.startsWith("/images/") && (
                <button
                  type="button"
                  onClick={migratePortrait}
                  disabled={busy}
                  className="mt-3 text-left text-xs font-semibold text-gold-dark underline underline-offset-4 disabled:opacity-50"
                >
                  Move current portrait to Supabase Storage
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className={labelClass}>Bio</span>
                <FieldWithIcon icon={AlignLeft} alignTop iconClassName="text-[#8D3E58]">
                  <textarea
                    required
                    rows={4}
                    value={profile.bio}
                    onChange={(event) => setProfile({ ...profile, bio: event.target.value })}
                    className={fieldClass}
                  />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>Phone shown on site</span>
                <FieldWithIcon icon={Phone} iconClassName="text-emerald-600">
                  <input
                    required
                    type="tel"
                    inputMode="tel"
                    pattern="\\+?[0-9()\\s-]{7,20}"
                    maxLength={20}
                    title="Use 7–20 digits, with optional spaces, +, parentheses, or hyphens."
                    value={profile.phone_display}
                    onChange={(event) => setProfile({ ...profile, phone_display: sanitizePhoneDisplay(event.target.value) })}
                    className={fieldClass}
                  />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>WhatsApp number (digits only)</span>
                <FieldWithIcon icon={MessageCircle} iconClassName="text-green-600">
                  <input
                    required
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]{7,15}"
                    maxLength={15}
                    title="Enter 7–15 digits only."
                    value={profile.phone_raw}
                    onChange={(event) => setProfile({ ...profile, phone_raw: event.target.value.replace(/\D/g, "").slice(0, 15) })}
                    className={fieldClass}
                  />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>Contact email</span>
                <FieldWithIcon icon={Mail} iconClassName="text-violet-600">
                  <input required type="email" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} className={fieldClass} />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>Business hours</span>
                <FieldWithIcon icon={Clock} iconClassName="text-amber-600">
                  <select
                    value={isPresetHours ? profile.hours : "custom"}
                    onChange={(event) => setProfile({
                      ...profile,
                      hours: event.target.value === "custom" ? "" : event.target.value,
                    })}
                    className={fieldClass}
                  >
                    {BUSINESS_HOUR_OPTIONS.map((hours) => (
                      <option key={hours} value={hours}>{hours}</option>
                    ))}
                    <option value="custom">Set custom hours</option>
                  </select>
                </FieldWithIcon>
                {!isPresetHours && (
                  <FieldWithIcon icon={Clock} iconClassName="text-amber-600">
                    <input
                      required
                      aria-label="Custom business hours"
                      placeholder="e.g. Mon–Sat: 10:00 AM–6:00 PM"
                      value={profile.hours}
                      onChange={(event) => setProfile({ ...profile, hours: event.target.value })}
                      className={`${fieldClass} mt-2`}
                    />
                  </FieldWithIcon>
                )}
              </label>
              <label>
                <span className={labelClass}>Instagram handle</span>
                <FieldWithIcon icon={Instagram} iconClassName="text-fuchsia-600">
                  <input required value={profile.instagram_handle} onChange={(event) => setProfile({ ...profile, instagram_handle: event.target.value })} className={fieldClass} />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>Instagram URL</span>
                <FieldWithIcon icon={Link2} iconClassName="text-purple-600">
                  <input required type="url" value={profile.instagram_url} onChange={(event) => setProfile({ ...profile, instagram_url: event.target.value })} className={fieldClass} />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>YouTube handle</span>
                <FieldWithIcon icon={Youtube} iconClassName="text-red-600">
                  <input required value={profile.youtube_handle} onChange={(event) => setProfile({ ...profile, youtube_handle: event.target.value })} className={fieldClass} />
                </FieldWithIcon>
              </label>
              <label>
                <span className={labelClass}>YouTube URL</span>
                <FieldWithIcon icon={Link2} iconClassName="text-red-500">
                  <input required type="url" value={profile.youtube_url} onChange={(event) => setProfile({ ...profile, youtube_url: event.target.value })} className={fieldClass} />
                </FieldWithIcon>
              </label>
              <label className="sm:col-span-2">
                <span className={labelClass}>Facebook URL</span>
                <FieldWithIcon icon={Facebook} iconClassName="text-blue-600">
                  <input required type="url" value={profile.facebook_url} onChange={(event) => setProfile({ ...profile, facebook_url: event.target.value })} className={fieldClass} />
                </FieldWithIcon>
              </label>
              <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                <button type="submit" disabled={busy} className="rounded-xl bg-[#8D3E58] px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#61283D] transition hover:-translate-y-0.5 hover:bg-[#79334B] hover:shadow-[0_6px_0_#61283D] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9F4C64]/25 disabled:opacity-50">
                  Save profile
                </button>
                {portraitFile && <span className="text-xs text-espresso/60">{portraitFile.name}</span>}
              </div>
            </div>
          </form>
        </section>

        <section className="mb-8 rounded-[1.25rem] border border-[#E7D8D4] border-t-4 border-t-[#A96B70] bg-[#FFFEFC] p-5 shadow-[0_4px_0_#E5D8D4,0_14px_28px_rgba(77,39,54,0.06)] sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE4DF] pb-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#E7D8D4] bg-[#F8EFF0] text-[#8D3E58] shadow-[0_2px_0_#E9D9D4]">
                <Images aria-hidden="true" size={19} strokeWidth={1.8} />
              </span>
              <div>
                <h2 className="font-serif text-2xl">Portfolio</h2>
                <p className="mt-1 text-sm text-espresso/60">
                  Published items appear on the website. Lower order numbers appear first.
                </p>
              </div>
            </div>
            {portfolio.some((item) => item.image_url.startsWith("/images/")) && (
              <button
                type="button"
                onClick={migrateLegacyImages}
                disabled={busy}
                className="rounded-xl border border-[#D8C4B7] bg-[#FFFCFA] px-4 py-2.5 text-sm font-semibold text-[#573744] shadow-[0_3px_0_#E8DCD5] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9F4C64]/20 disabled:opacity-50"
              >
                Move existing images to Storage
              </button>
            )}
          </div>
          {migrationProgress && <p className="mb-4 text-xs text-gold-dark">{migrationProgress}</p>}

          <form onSubmit={handleAddItem} className="mb-7 grid gap-4 rounded-2xl border border-[#E8D8D2] bg-[#FBF6F4] p-4 shadow-[inset_0_2px_5px_rgba(87,48,57,0.04),0_3px_0_#E8DCD5] sm:grid-cols-2 lg:grid-cols-5">
            <label>
              <span className={labelClass}>Title</span>
              <FieldWithIcon icon={Sparkles}>
                <input required value={newItem.title} onChange={(event) => setNewItem({ ...newItem, title: event.target.value })} className={fieldClass} />
              </FieldWithIcon>
            </label>
            <label>
              <span className={labelClass}>Category</span>
              <FieldWithIcon icon={Images}>
                <select value={newItem.category} onChange={(event) => setNewItem({ ...newItem, category: event.target.value as PortfolioRow["category"] })} className={fieldClass}>
                  {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                </select>
              </FieldWithIcon>
            </label>
            <label>
              <span className={labelClass}>Image (JPG, PNG, WebP; up to 10 MB)</span>
              <input required type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setNewImage(event.target.files?.[0] ?? null)} className="block w-full text-xs text-espresso/70" />
            </label>
            <label>
              <span className={labelClass}>Caption</span>
              <FieldWithIcon icon={AlignLeft}>
                <input value={newItem.caption} onChange={(event) => setNewItem({ ...newItem, caption: event.target.value })} className={fieldClass} />
              </FieldWithIcon>
            </label>
            <div className="flex items-end gap-3">
              <label className="flex items-center gap-2 pb-3 text-xs text-espresso/75">
                <input type="checkbox" checked={newItem.is_published} onChange={(event) => setNewItem({ ...newItem, is_published: event.target.checked })} />
                Publish
              </label>
              <button type="submit" disabled={busy} className="mb-0.5 rounded-xl bg-[#8D3E58] px-4 py-3 text-sm font-semibold text-white shadow-[0_4px_0_#61283D] transition hover:-translate-y-0.5 hover:bg-[#79334B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9F4C64]/25 disabled:opacity-50">
                Add item
              </button>
            </div>
          </form>

          {portfolio.length > PORTFOLIO_PAGE_SIZE && (
            <nav
              aria-label="Portfolio pagination"
              className="mb-5 flex flex-wrap items-center justify-between gap-3"
            >
              <p aria-live="polite" className="text-sm text-espresso/65">
                Showing {portfolioStartIndex + 1}–
                {Math.min(portfolioStartIndex + PORTFOLIO_PAGE_SIZE, portfolio.length)} of{" "}
                {portfolio.length} images
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPortfolioPage(currentPortfolioPage - 1)}
                  disabled={currentPortfolioPage === 1}
                  className="rounded-lg border border-[#E8D8D2] bg-white px-3 py-2 text-sm font-medium text-[#573744] transition-colors hover:bg-[#F8EFF0] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9F4C64]/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                {pageNumbers.map((page, index) => {
                  const previousPage = pageNumbers[index - 1];
                  return (
                    <span key={page} className="inline-flex items-center gap-1.5">
                      {previousPage && page - previousPage > 1 && (
                        <span aria-hidden="true" className="px-1 text-espresso/45">
                          …
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => setPortfolioPage(page)}
                        aria-current={page === currentPortfolioPage ? "page" : undefined}
                        aria-label={`Go to portfolio page ${page}`}
                        className={`min-w-9 rounded-lg border px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9F4C64]/20 ${
                          page === currentPortfolioPage
                            ? "border-[#8D3E58] bg-[#8D3E58] text-white"
                            : "border-[#E8D8D2] bg-white text-[#573744] hover:bg-[#F8EFF0]"
                        }`}
                      >
                        {page}
                      </button>
                    </span>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setPortfolioPage(currentPortfolioPage + 1)}
                  disabled={currentPortfolioPage === portfolioPageCount}
                  className="rounded-lg border border-[#E8D8D2] bg-white px-3 py-2 text-sm font-medium text-[#573744] transition-colors hover:bg-[#F8EFF0] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9F4C64]/20 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </nav>
          )}

          <div className="space-y-4">
            {visiblePortfolio.map((item) => (
              <PortfolioEditor
                key={item.id}
                item={item}
                busy={busy}
                fieldClass={fieldClass}
                labelClass={labelClass}
                onSave={handleSaveItem}
                onDelete={handleDeleteItem}
                onChange={(updated) =>
                  setPortfolio((current) =>
                    current.map((entry) => entry.id === updated.id ? updated : entry),
                  )
                }
              />
            ))}
            {!portfolio.length && (
              <p className="rounded-xl bg-[#F8EFF0] p-4 text-sm text-[#735E64]">
                No portfolio items yet. Add the first item using the form above.
              </p>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function PortfolioEditor({
  item,
  busy,
  fieldClass,
  labelClass,
  onSave,
  onDelete,
  onChange,
}: {
  item: PortfolioRow;
  busy: boolean;
  fieldClass: string;
  labelClass: string;
  onSave: (item: PortfolioRow, replacement: File | null) => Promise<void>;
  onDelete: (item: PortfolioRow) => Promise<void>;
  onChange: (item: PortfolioRow) => void;
}) {
  const [replacement, setReplacement] = useState<File | null>(null);
  const [sortOrder, setSortOrder] = useState(String(item.sort_order));

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void onSave(item, replacement);
        setReplacement(null);
      }}
      className="grid gap-4 rounded-2xl border border-[#E8D8D2] bg-white/80 p-4 shadow-[0_3px_0_#EEE2DC] sm:grid-cols-[120px_1fr] sm:p-5"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-champagne">
        <Image src={item.image_url} alt={item.title} fill sizes="120px" unoptimized className="object-cover" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label>
          <span className={labelClass}>Title</span>
          <FieldWithIcon icon={Sparkles}>
            <input required value={item.title} onChange={(event) => onChange({ ...item, title: event.target.value })} className={fieldClass} />
          </FieldWithIcon>
        </label>
        <label>
          <span className={labelClass}>Category</span>
          <FieldWithIcon icon={Images}>
            <select value={item.category} onChange={(event) => onChange({ ...item, category: event.target.value as PortfolioRow["category"] })} className={fieldClass}>
              {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
            </select>
          </FieldWithIcon>
        </label>
        <label>
          <span className={labelClass}>Order</span>
          <FieldWithIcon icon={Hash}>
            <input
              required
              type="text"
              inputMode="numeric"
              pattern="[0-9]{1,6}"
              maxLength={6}
              value={sortOrder}
              onChange={(event) => {
                const digits = event.target.value.replace(/\D/g, "").slice(0, 6);
                setSortOrder(digits);
                if (digits) onChange({ ...item, sort_order: Number(digits) });
              }}
              className={fieldClass}
            />
          </FieldWithIcon>
        </label>
        <label className="flex items-center gap-2 pt-5 text-xs text-espresso/75">
          <input type="checkbox" checked={item.is_published} onChange={(event) => onChange({ ...item, is_published: event.target.checked })} />
          Published on site
        </label>
        <label className="sm:col-span-2 lg:col-span-4">
          <span className={labelClass}>Caption</span>
          <FieldWithIcon icon={AlignLeft}>
            <input value={item.caption} onChange={(event) => onChange({ ...item, caption: event.target.value })} className={fieldClass} />
          </FieldWithIcon>
        </label>
        <label className="sm:col-span-2 lg:col-span-2">
          <span className={labelClass}>Replace image</span>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setReplacement(event.target.files?.[0] ?? null)} className="block w-full text-xs text-espresso/70" />
        </label>
        <div className="flex flex-wrap items-end gap-2 sm:col-span-2 lg:col-span-2 lg:justify-end">
          <button type="submit" disabled={busy} className="rounded-sm bg-[#9F4C64] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#873D54] disabled:opacity-50">
            Save
          </button>
          <button type="button" disabled={busy} onClick={() => void onDelete(item)} className="rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 shadow-[0_3px_0_#F5E0E0] transition hover:-translate-y-0.5 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200 disabled:opacity-50">
            Remove from portfolio
          </button>
        </div>
      </div>
    </form>
  );
}
