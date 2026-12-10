import type { Metadata } from "next";
import LegalPage, { LegalSection } from "@/components/LegalPage";
import { getPublicSiteProfile } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy | GoldenBrush by Sumita",
  description:
    "Learn how GoldenBrush by Sumita handles information shared through this website and booking enquiries.",
};

const SECTIONS: LegalSection[] = [
  {
    title: "Information you choose to share",
    paragraphs: [
      "The booking enquiry form asks for your name, phone number, chosen service, event date, venue or area, and any additional details you choose to include.",
      "Selecting WhatsApp or Email prepares a message in the relevant app or mail service. This website does not submit the form to a GoldenBrush server. You decide whether to send the prepared message.",
    ],
  },
  {
    title: "How enquiry information is used",
    paragraphs: [
      "If you send an enquiry, the information may be used to reply to you, discuss availability, understand the service requested, and coordinate a booking.",
    ],
  },
  {
    title: "Messaging and third-party services",
    paragraphs: [
      "When you send an enquiry through WhatsApp or email, the provider you choose processes that communication under its own terms and privacy practices.",
      "This website also links to social platforms and displays Instagram Reel embeds on supported screens. When third-party content loads or you follow an external link, that provider may receive technical information about your browser or device and process it under its own privacy policy. GoldenBrush does not control those services.",
    ],
  },
  {
    title: "Keeping information safe",
    paragraphs: [
      "Please include only information needed to discuss your booking. If you send an enquiry, related messages may be kept for as long as needed to respond, manage the booking, or meet applicable record-keeping requirements.",
      "Reasonable care is taken with enquiry information, but communication over the internet and third-party services cannot be guaranteed to be completely secure.",
    ],
  },
  {
    title: "Your choices and requests",
    paragraphs: [
      "You may contact us to ask about, correct, or request deletion of information you have shared. Requests may be subject to information that must be retained for an agreed booking or applicable legal requirements.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "This policy may be updated when the website or enquiry process changes. The date at the top of this page shows when it was last reviewed.",
    ],
  },
];

export default async function PrivacyPolicyPage() {
  const profile = await getPublicSiteProfile();

  return (
    <LegalPage
      title="Privacy Policy"
      introduction="This policy explains what information you may share when enquiring about services from GoldenBrush by Sumita and how it is handled."
      lastUpdated="December 2, 2026"
      sections={SECTIONS}
      profile={profile}
    />
  );
}
