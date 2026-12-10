"use client";

import { useState } from "react";
import {
  Brush,
  CalendarDays,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UserRound,
} from "lucide-react";
import Image from "next/image";
import { SERVICES } from "@/data/siteData";
import { DEFAULT_SITE_PROFILE } from "@/data/siteProfile";
import { INDIAN_CITY_SUGGESTIONS } from "@/data/indianCities";
import { BookingFormData, SiteProfile } from "@/types";

interface ContactBookingFormProps {
  defaultService: string;
  profile?: SiteProfile;
}

export default function ContactBookingForm({
  defaultService,
  profile = DEFAULT_SITE_PROFILE,
}: ContactBookingFormProps) {
  const [form, setForm] = useState<BookingFormData>({
    name: "",
    phone: "",
    eventDate: "",
    service: defaultService,
    venueLocation: "",
    notes: "",
  });

  const formatEventDate = () =>
    form.eventDate
      ? new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(new Date(`${form.eventDate}T00:00:00`))
      : "Flexible / to be confirmed";

  const buildInquiryText = (channel: "whatsapp" | "email") => {
    const heading = (text: string) =>
      channel === "whatsapp" ? `*${text}*` : text;
    const detail = (label: string, value: string) =>
      channel === "whatsapp"
        ? `• *${label}:* ${value}`
        : `${label}: ${value}`;

    return [
      "Hello Sumita,",
      "",
      "I'd like to enquire about booking with GoldenBrush by Sumita. Here are my details:",
      "",
      heading("Contact details"),
      detail("Name", form.name.trim()),
      detail("Phone / WhatsApp", form.phone.trim()),
      "",
      heading("Event details"),
      detail("Service", form.service),
      detail("Event date", formatEventDate()),
      detail("Venue / area", form.venueLocation.trim() || "Not provided"),
      detail("Additional details", form.notes.trim() || "Not provided"),
      "",
      "Thank you. I look forward to hearing from you.",
    ].join("\n");
  };

  const handleWhatsApp = () => {
    const url = `https://wa.me/${profile.phone_raw}?text=${encodeURIComponent(
      buildInquiryText("whatsapp")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleEmail = () => {
    const subject = `Booking enquiry - ${form.service} (${formatEventDate()})`;
    const url = new URL("https://mail.google.com/mail/");
    url.searchParams.set("view", "cm");
    url.searchParams.set("fs", "1");
    url.searchParams.set("to", profile.email);
    url.searchParams.set("su", subject);
    url.searchParams.set("body", buildInquiryText("email"));
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  const fieldClass =
    "w-full rounded-sm border border-gold/30 bg-white py-3 pl-10 pr-3.5 text-sm text-espresso placeholder:text-espresso/40 transition-colors focus:border-gold-dark focus:outline-none focus:ring-2 focus:ring-gold/20";
  const fieldIconClass =
    "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-dark/75";

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        handleWhatsApp();
      }}
      className="space-y-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75">
            Your name
          </label>
          <div className="relative">
            <UserRound className={fieldIconClass} aria-hidden="true" />
            <input
              id="booking-name"
              type="text"
              autoComplete="name"
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="e.g. Priya Sharma"
              className={fieldClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75">
            Phone / WhatsApp
          </label>
          <div className="relative">
            <Phone className={fieldIconClass} aria-hidden="true" />
            <input
              id="booking-phone"
              type="tel"
              autoComplete="tel"
              required
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
              placeholder="+91 98765 43210"
              className={fieldClass}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="booking-service" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75">
            Service
          </label>
          <div className="relative">
            <Brush className={fieldIconClass} aria-hidden="true" />
            <select
              id="booking-service"
              value={form.service}
              onChange={(event) => setForm({ ...form, service: event.target.value })}
              className={`${fieldClass} appearance-none pr-10`}
            >
              {SERVICES.map((service) => (
                <option key={service.id} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/50"
              aria-hidden="true"
            />
          </div>
        </div>
        <div>
          <label htmlFor="booking-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75">
            Event Date
          </label>
          <div className="relative">
            <CalendarDays className={fieldIconClass} aria-hidden="true" />
            <input
              id="booking-date"
              type="date"
              value={form.eventDate}
              onChange={(event) => setForm({ ...form, eventDate: event.target.value })}
              className={fieldClass}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-espresso/55">
            Leave blank if your date is flexible.
          </p>
        </div>
      </div>

      <div>
        <label htmlFor="booking-location" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75">
          Venue / Area
        </label>
        <div className="relative">
          <MapPin className={fieldIconClass} aria-hidden="true" />
          <input
            id="booking-location"
            type="text"
            autoComplete="address-level2"
            list="indian-city-suggestions"
            aria-describedby="booking-location-hint"
            value={form.venueLocation}
            onChange={(event) =>
              setForm({ ...form, venueLocation: event.target.value })
            }
            placeholder="City, area, or venue (e.g. South Delhi)"
            className={fieldClass}
          />
          <datalist id="indian-city-suggestions">
            {INDIAN_CITY_SUGGESTIONS.map(({ name, region }) => (
              <option key={name} value={name} label={`${region}, India`} />
            ))}
          </datalist>
        </div>
        <p
          id="booking-location-hint"
          className="mt-1.5 text-[11px] text-espresso/55"
        >
          Start typing for Indian city suggestions, or enter any area or venue.
        </p>
      </div>

      <div>
        <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-espresso/75">
          Additional Details
        </label>
        <div className="relative">
          <Sparkles
            className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-gold-dark/75"
            aria-hidden="true"
          />
          <textarea
            id="booking-notes"
            rows={3}
            value={form.notes}
            onChange={(event) => setForm({ ...form, notes: event.target.value })}
            placeholder="Number of looks, getting-ready time, and the style you love..."
            className={`${fieldClass} resize-y pl-10`}
          />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0B7A43] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#086B3A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B7A43] focus-visible:ring-offset-2"
        >
          <Image
            src="/images/whatsapp-24.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] brightness-0 invert"
          />
          Send via WhatsApp
        </button>
        <button
          type="button"
          onClick={handleEmail}
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-espresso transition-colors hover:bg-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
        >
          <Mail className="h-4 w-4 text-gold-dark" />
          Send via Email
        </button>
      </div>
      <p className="text-center text-xs leading-relaxed text-espresso/60">
        WhatsApp opens a ready-to-send message; email opens a Gmail draft for you
        to review and send.
      </p>
    </form>
  );
}
