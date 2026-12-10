import { BRAND_CONFIG } from "@/data/siteData";
import type { SiteProfile } from "@/types";

export const DEFAULT_SITE_PROFILE: SiteProfile = {
  bio: "Welcome to GoldenBrush by Sumita. Trained at UK International London Beauty School, New Delhi, I create bridal and occasion looks across Delhi NCR & Nepal. My focus is on thoughtful, long-wearing makeup, hairstyling, and nail looks that help you feel like yourself.",
  portrait_url: "/images/about-portrait.jpg",
  phone_display: BRAND_CONFIG.phoneDisplay,
  phone_raw: BRAND_CONFIG.phoneRaw,
  email: BRAND_CONFIG.email,
  hours: BRAND_CONFIG.hours,
  instagram_handle: BRAND_CONFIG.socials.instagramHandle,
  instagram_url: BRAND_CONFIG.socials.instagramUrl,
  youtube_handle: BRAND_CONFIG.socials.youtubeHandle,
  youtube_url: BRAND_CONFIG.socials.youtubeUrl,
  facebook_url: BRAND_CONFIG.socials.facebookUrl,
};
