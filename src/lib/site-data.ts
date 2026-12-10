import { PORTFOLIO_ITEMS } from "@/data/siteData";
import { DEFAULT_SITE_PROFILE } from "@/data/siteProfile";
import type { PortfolioItem, SiteProfile } from "@/types";
import type { PortfolioRow, SiteProfileRow } from "@/lib/supabase/database.types";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { logger } from "@/lib/logger";

export function toPortfolioItem(row: PortfolioRow): PortfolioItem {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    imageSrc: row.image_url,
    caption: row.caption,
  };
}

function isNextDynamicServerError(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;
  const digest = "digest" in error ? String((error as { digest?: unknown }).digest) : "";
  return digest === "DYNAMIC_SERVER_USAGE";
}

export async function getPublicSiteProfile(): Promise<SiteProfile> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("site_profile")
      .select("*")
      .eq("id", "main")
      .maybeSingle();

    if (error) {
      logger.traceError("SiteData:Profile", "Could not load site profile from Supabase", error);
      return DEFAULT_SITE_PROFILE;
    }

    return data ? profileFromRow(data) : DEFAULT_SITE_PROFILE;
  } catch (error) {
    if (isNextDynamicServerError(error)) throw error;
    logger.traceError("SiteData:Profile", "Unexpected error loading site profile", error);
    return DEFAULT_SITE_PROFILE;
  }
}

export async function getPublicPortfolio(): Promise<PortfolioItem[]> {
  try {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("portfolio_items")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      logger.traceError("SiteData:Portfolio", "Could not load portfolio from Supabase", error);
      return PORTFOLIO_ITEMS;
    }

    return data.map(toPortfolioItem);
  } catch (error) {
    if (isNextDynamicServerError(error)) throw error;
    logger.traceError("SiteData:Portfolio", "Unexpected error loading portfolio", error);
    return PORTFOLIO_ITEMS;
  }
}

export function profileFromRow(row: SiteProfileRow): SiteProfile {
  return {
    bio: row.bio,
    portrait_url: row.portrait_url,
    phone_display: row.phone_display,
    phone_raw: row.phone_raw,
    email: row.email,
    hours: row.hours,
    instagram_handle: row.instagram_handle,
    instagram_url: row.instagram_url,
    youtube_handle: row.youtube_handle,
    youtube_url: row.youtube_url,
    facebook_url: row.facebook_url,
  };
}
