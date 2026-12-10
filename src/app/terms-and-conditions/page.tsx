import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";
import { getPublicSiteProfile } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms & Conditions | GoldenBrush by Sumita",
  description:
    "Review the website and booking enquiry terms for GoldenBrush by Sumita services.",
};

const SECTIONS: LegalSection[] = [
  {
    title: "Using this website",
    paragraphs: [
      "This website provides information about makeup, hairstyling, nail art, and related services offered by GoldenBrush by Sumita. Service details and availability may change; confirm the details of your enquiry directly before making plans.",
      "Portfolio images show examples of previous work and are for reference when discussing a look. A particular result or style is not guaranteed by viewing an image.",
    ],
  },
  {
    title: "Enquiries and booking confirmation",
    paragraphs: [
      "Sending an enquiry through WhatsApp or email is a request to discuss a booking and does not, by itself, reserve or confirm a date.",
      "A booking is confirmed after the service, date, location, availability, and quote have been discussed directly and the required advance has been received.",
    ],
  },
  {
    title: "Payment and changes",
    paragraphs: [
      "As stated on the booking page, a 30% advance is required to confirm a date and is non-refundable. The remaining balance is due on the event date.",
      "Any changes or exceptions are discussed and confirmed directly before proceeding. Please contact Sumita as soon as possible if your event details change.",
    ],
  },
  {
    title: "External services and links",
    paragraphs: [
      "The website may link to or embed content from services such as Instagram, WhatsApp, and email providers. Those services are operated by third parties and are subject to their own terms and policies.",
    ],
  },
  {
    title: "Website content",
    paragraphs: [
      "Please do not copy, republish, or use website text, branding, or portfolio material without permission from GoldenBrush by Sumita or the relevant rights holder.",
    ],
  },
  {
    title: "Applicable rights and updates",
    paragraphs: [
      "These terms do not limit any rights that cannot be limited under applicable law. The terms may be updated from time to time; the date at the top of this page shows when they were last reviewed.",
    ],
  },
];

export default async function TermsAndConditionsPage() {
  const profile = await getPublicSiteProfile();

  return (
    <LegalPage
      title="Terms & Conditions"
      introduction="These terms cover use of the GoldenBrush by Sumita website and the booking enquiry process."
      lastUpdated="December 2, 2026"
      sections={SECTIONS}
      profile={profile}
    />
  );
}
