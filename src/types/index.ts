export type ServiceCategory =
  | "All"
  | "Bridal"
  | "Party"
  | "Engagement"
  | "Editorial"
  | "Traditional"
  | "Model";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: "crown" | "sparkles" | "flower" | "scissors" | "camera" | "brush";
  photoSrc: string;
  photoAlt: string;
  photoPosition?: "center" | "top";
  category: Exclude<ServiceCategory, "All">;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  iconName: "gem" | "mapPin" | "shieldCheck";
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  imageSrc: string;
  caption: string;
}

export interface SiteProfile {
  bio: string;
  portrait_url: string;
  phone_display: string;
  phone_raw: string;
  email: string;
  hours: string;
  instagram_handle: string;
  instagram_url: string;
  youtube_handle: string;
  youtube_url: string;
  facebook_url: string;
}

export interface ReelItem {
  id: string;
  reelCode: string;
  url: string;
  badge: string;
  title: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  location: string;
  service: string;
  rating: 4 | 5;
}

export interface BookingFormData {
  name: string;
  phone: string;
  eventDate: string;
  service: string;
  venueLocation: string;
  notes: string;
}
