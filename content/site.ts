// Business facts. NAP (name, address, phone) must match everywhere, so edit it here only.

// `||`, not `??`: a blank NEXT_PUBLIC_SITE_URL (as copied from .env.example)
// must fall back too, or `new URL("")` breaks the build.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "McDonald Exterminators",
  /** As written on their privacy policy and terms. */
  legalName: "McDonald Exterminators, Inc.",
  phone: "863-533-1294",
  phoneHref: "tel:+18635331294",
  email: "info@McDonaldExterminators.com",
  address: {
    street: "360 S. 1st Ave",
    city: "Bartow",
    state: "FL",
    zip: "33830",
  },
  foundingYear: 1959,
  foundingCity: "Lakeland",
  /**
   * The number customers text (photos included). This is the GoHighLevel texting
   * number, not the main phone line: texts land in GoHighLevel → Conversations,
   * where a workflow can analyze photos. Every "Text us" button uses it.
   */
  textNumber: "863-457-2734",
  url: siteUrl,
  /** Office hours, from the old site's contact page. */
  hours: "Monday to Friday, 8 AM to 6 PM",
  /**
   * Their Google Business Profile ("McDonald Exterminators Inc", Bartow), as a
   * stable Maps CID link. Linked from the site and listed in the JSON-LD
   * sameAs, so Google can tie the site to the profile. Knowledge graph ID
   * /g/1v2jdqjs, place 0x88dd17bd5de6fd7f:0xf56c7363e7fd4da2.
   */
  googleBusiness: "https://maps.google.com/?cid=17684636709708189090",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100063519311583",
    instagram: "https://www.instagram.com/mcdonaldexterminators",
    linkedin: "https://www.linkedin.com/company/mcdonald-exterminators/",
  },
  /** Their stated same day policy, from the old site. */
  sameDay: "Call before 2 PM for same day service",
  region: "Polk County, FL",
  /** Brand tagline: hero headline, footer, and share image. */
  tagline: "Keep Florida outside.",
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;

/** Address links open their Google Business Profile, not a generic map search. */
export const mapsUrl = site.googleBusiness;

// ---------------------------------------------------------------------------
// Demo guardrail
// ---------------------------------------------------------------------------

// Search engines may index only the production deployment (the site on
// www.mcdonaldexterminators.com). Vercel preview builds, local dev, and test
// builds are demos: robots.txt disallows everything, every page is noindex,
// and the sitemap is empty, so preview links never show up in Google.
export const IS_DEMO = process.env.VERCEL_ENV !== "production";

// Google Analytics 4, loaded directly ("McDonald Exterminators" web stream, the same
// property the old site used). null removes it.
// Do not also add a Google Analytics tag inside Tag Manager, or every visit is counted twice.
export const GA_MEASUREMENT_ID: string | null = "G-7XP5Q72MXN";

// Google Ads account tag, copied from the old site. null removes it.
export const GOOGLE_ADS_ID: string | null = "AW-17583644549";
// Google Ads conversion ("Contact Us"), sent each time a quote form is saved.
// The name comes from the conversion action in Google Ads. null stops sending it.
export const GOOGLE_ADS_LEAD_CONVERSION: string | null = "ads_conversion_Contact_Us_1";

// Meta (Facebook) Pixel, copied from the old site. Sends a PageView on every page,
// as before. null removes it.
export const META_PIXEL_ID: string | null = "9307303622727901";

// Google Tag Manager container, for any other tags.
// Those are set up in Tag Manager (tagmanager.google.com), not in this code. null removes it.
export const GTM_ID: string | null = "GTM-WH8QTB97";

// ---------------------------------------------------------------------------
// Placeholders. Every value below needs confirming with the owner.
// ---------------------------------------------------------------------------

// Termite service is offered (the old site has a Termite Defense plan).
// false hides the termite service page, pest page, and their links.
export const SHOW_TERMITES = true;

// Bed bugs are not offered right now (owner, December 2026), but may be later.
// true brings back the pest page and its links. Before switching it on: add a
// price in content/pricing.ts, add "bed-bugs" to the services that cover it in
// content/services.ts, and remove the bed bug redirects in next.config.ts.
export const SHOW_BED_BUGS: boolean = false;

// Light snow drifting over every page, for the holidays. true turns it on, false
// turns it off. How it looks and moves is set in components/site/snow.tsx.
export const SHOW_SNOW: boolean = true;

// The intro offer. Edit it here only: the coupon, quote forms, plan cards, and
// every call to action read from this. Swap it for seasonal offers, or set
// SHOW_OFFER to false to hide it everywhere.
export const SHOW_OFFER = true;
export const OFFER = {
  headline: "$50 off your first service",
  bar: "New customers: $50 off your first service.",
  /** Big text on the coupon. */
  amount: "$50 OFF",
  /** Line under the amount on the coupon. */
  detail: "Your first service",
  /** Small tag on plan cards. */
  tag: "$50 off for new customers",
  /** Fine print on the coupon. */
  terms: "New customers only. Ask when you book or claim it online.",
};

// Shows the price line on plan cards (now "Free estimate"). false hides it.
export const SHOW_PRICING = true;

// Real numbers from their Google Business Profile, checked 2026-11-20.
// Set to null to hide the rating everywhere (UI and JSON-LD).
export const GOOGLE_RATING: {
  value: number;
  count: number;
  countLabel: string;
} | null = {
  value: 5,
  count: 204,
  countLabel: "204",
};

export const GOOGLE_REVIEWS_URL = site.googleBusiness;

// TODO(owner): Second review platform. Use whichever they actually have
// (Trustpilot, Facebook, or Nextdoor), with real numbers. null hides it.
export const SECOND_RATING: {
  platform: "trustpilot" | "facebook" | "nextdoor";
  label: string;
  value: number;
  countLabel: string;
  url: string;
} | null = null;

// Floating card in the homepage hero. Their real same day policy, not a live schedule.
export const HERO_AVAILABILITY = { title: "Same day service", detail: "Call before 2 PM" };
// Florida (FDACS) pest control licenses, supplied by the owner (November 2026).
export const FDACS_LICENSE: string | null = "JB3680";
export const CERTIFIED_OPERATOR_LICENSE: string | null = "JF9080";

// "Best of Bartow" award shown near the top of the homepage. null hides it.
export const BEST_OF_AWARD: { year: number; label: string } | null = {
  year: 2026,
  label: "Voted Best Pest Control in Bartow, 2026",
};

// How fast the office calls back during office hours, in minutes (owner,
// November 2026). After hours the message says next business day. null says "shortly".
export const CALLBACK_MINUTES: number | null = 15;

// TODO(owner): Confirm these milestones and years.
export const TIMELINE = [
  { year: "1959", text: "Started as a small family business" },
  { year: "Later", text: "Moved the office to Bartow" },
  { year: "Today", text: "Serving all of Polk County" },
];

// Confirmed by the owner (November 2026): no contract is required.
export const NO_LONG_CONTRACTS_CONFIRMED = true;

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Pests", href: "/pests" },
  { label: "Pricing", href: "/pricing" },
  { label: "Service Areas", href: "/areas" },
  { label: "About", href: "/about" },
  { label: "Press", href: "/press" },
] as const;
