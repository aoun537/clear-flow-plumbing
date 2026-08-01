/* ===========================================================================
   BUSINESS CONFIGURATION — SINGLE SOURCE OF TRUTH
   ===========================================================================

   ⚠️  THIS IS THE ONLY FILE YOU MUST EDIT to rebrand the entire site.

   Every business name, phone number, email, address, service area, opening
   hour and social link on the site is read from here. Nothing is hardcoded in
   the components. Change a value below and it updates everywhere — the navbar,
   footer, hero, CTAs, the emergency banner, the <title>, the OpenGraph tags
   and the Google LocalBusiness schema markup.

   HOW TO USE
   ----------
   1. Replace every value marked `PLACEHOLDER` below with your real details.
   2. Delete the `PLACEHOLDER` marker from `configStatus` when you're done.
   3. Run `npm run dev` and check the site.

   ⚠️  DO NOT DEPLOY with placeholder values still in place. Wrong contact
   details and a wrong address actively damage your local SEO, because Google
   cross-checks the address here against your Google Business Profile.
   =========================================================================== */

/** Set to false once you have replaced every PLACEHOLDER value below. */
export const configStatus = {
  hasPlaceholders: true,
} as const;

/* --------------------------------------------------------------------------
   1. IDENTITY
   -------------------------------------------------------------------------- */
export const identity = {
  name: "ClearFlow Plumbing",
  /** Short form used in the navbar and footer logo. */
  shortName: "ClearFlow",
  /** PLACEHOLDER — set this to your exact registered company name. */
  legalName: "ClearFlow Plumbing Ltd",
  /** PLACEHOLDER — one line, shown under the logo in the footer */
  tagline: "Trusted local plumbers. Available 24/7, 365 days a year.",
  /** PLACEHOLDER — year founded, used in the About timeline */
  foundedYear: 2004,
} as const;

/* --------------------------------------------------------------------------
   2. CONTACT
   -------------------------------------------------------------------------- */

/* ⚠️ PLACEHOLDER PHONE — replace with your real number.
 *
 * Taken from Ofcom's reserved fictional range (01632 960000–960999), the block
 * set aside for drama and examples so it can never route to a real person.
 * A "realistic-looking" invented number almost always belongs to somebody, and
 * a plumbing site publishing it would send them your 2am emergency calls.
 *
 * Other reserved ranges if you prefer a different format:
 *   Mobile      07700 900000–900999
 *   Freephone   0808 157 0000–0999
 */
const PHONE_DISPLAY = "01632 960 555";

/** International format for the tel: link and schema markup. */
const PHONE_E164 = "+441632960555";

export const contact = {
  phone: {
    /** Human-readable, e.g. "0117 234 5678" */
    display: PHONE_DISPLAY,
    /** E.164 for schema.org / click-to-call, e.g. "+441172345678" */
    e164: PHONE_E164,
    /** Ready-to-use href — derived, never edit this. */
    href: `tel:${PHONE_E164}`,
  },
  /* ⚠️ PLACEHOLDER EMAIL — replace with a real inbox.
   * Matches the business name so it reads correctly, but you must actually own
   * clearflowplumbing.co.uk. You'll need that domain verified in Resend anyway
   * before the quote form can send. */
  email: "hello@clearflowplumbing.co.uk",
  get emailHref() {
    return `mailto:${this.email}`;
  },
  /** PLACEHOLDER — optional WhatsApp number in E.164, or null to hide the button */
  whatsapp: null as string | null,
} as const;

/* --------------------------------------------------------------------------
   3. ADDRESS & LOCATION
   Used by the footer, the Google Map embed and the LocalBusiness schema.
   -------------------------------------------------------------------------- */
/* ⚠️ PLACEHOLDER ADDRESS — Manchester was chosen arbitrarily so the site reads
 * coherently; you haven't told me your city yet. Replace ALL of it.
 *
 * This is the single most important block to get right. It feeds the footer
 * map AND the LocalBusiness schema markup, and Google cross-checks it against
 * your Google Business Profile — a mismatch actively damages local ranking.
 *
 * The street is an invented unit on a generic business park and the
 * coordinates point at the city centre, deliberately, so the map never lands
 * on a real person's home. */
export const address = {
  street: "Unit 7, Wellington Business Park",
  /** Town or city */
  locality: "Manchester",
  /** County / state */
  region: "Greater Manchester",
  postalCode: "M3 4EN",
  /** ISO 3166-1 alpha-2 country code */
  country: "GB",
  /** Latitude/longitude of your premises.
   *  Find them: open Google Maps, right-click your location, click the
   *  coordinates at the top of the menu to copy them. */
  geo: { lat: 53.4794, lng: -2.2453 },
} as const;

/** Single-line address for display. Derived — no need to edit. */
export const addressOneLine = [
  address.street,
  address.locality,
  address.region,
  address.postalCode,
].filter(Boolean).join(", ");

/* --------------------------------------------------------------------------
   4. OPENING HOURS
   `days` uses schema.org two-letter codes: Mo Tu We Th Fr Sa Su
   Set `alwaysOpen: true` if you genuinely operate 24/7.
   -------------------------------------------------------------------------- */
export const hours = {
  /** PLACEHOLDER — true if you take calls 24/7 */
  alwaysOpen: false,
  /** Emergency line availability, shown on the emergency badge */
  emergencyAvailable: true,
  /** PLACEHOLDER — your guaranteed response time for emergencies */
  emergencyResponse: "60 minutes",
  /** PLACEHOLDER — your real office hours */
  schedule: [
    { label: "Monday – Friday", days: ["Mo", "Tu", "We", "Th", "Fr"], open: "08:00", close: "18:00" },
    { label: "Saturday",        days: ["Sa"],                          open: "09:00", close: "16:00" },
    { label: "Sunday",          days: ["Su"],                          open: null,    close: null    },
  ],
} as const;

/* --------------------------------------------------------------------------
   5. SERVICE AREAS
   `primary` is your main town/city, `secondary` any additional coverage.
   -------------------------------------------------------------------------- */
export const serviceAreas = {
  /* ⚠️ PLACEHOLDER AREAS — real Manchester districts, so the project cards and
   * area chips read like a genuine coverage list instead of "Area One".
   * Swap for the places you actually cover. */
  /** The city/region name used throughout the copy */
  primaryRegion: "Manchester",
  /** Neighbourhoods/suburbs you cover in the primary region */
  primary: [
    "Didsbury", "Chorlton", "Salford", "Prestwich", "Stretford", "Sale",
    "Urmston", "Eccles", "Swinton", "Whitefield", "Withington", "Levenshulme",
    "Fallowfield", "Rusholme", "Moss Side", "Ancoats", "Ardwick", "Gorton",
    "Openshaw", "Blackley", "Crumpsall", "Cheetham Hill", "Hulme", "Trafford",
  ],
  /** Second region, or set to null to hide that column */
  secondaryRegion: "Stockport" as string | null,
  secondary: [
    "Cheadle", "Bramhall", "Marple", "Hazel Grove", "Reddish", "Heaton Moor",
    "Edgeley", "Romiley",
  ],
} as const;

/* --------------------------------------------------------------------------
   6. SOCIAL PROFILES
   Set any to null to hide that icon. These also feed the schema `sameAs`
   property, which helps Google connect the site to your profiles.
   -------------------------------------------------------------------------- */
export const social = {
  facebook: null as string | null,   // PLACEHOLDER e.g. "https://facebook.com/yourbusiness"
  instagram: null as string | null,  // PLACEHOLDER
  twitter: null as string | null,    // PLACEHOLDER
  linkedin: null as string | null,   // PLACEHOLDER
} as const;

/* --------------------------------------------------------------------------
   7. TRUST SIGNALS
   -------------------------------------------------------------------------- */
export const trust = {
  /** PLACEHOLDER — accreditations. Delete any that don't apply to you. */
  certifications: [
    { name: "Gas Safe Register", icon: "Shield" },
    { name: "WaterSafe",         icon: "Droplets" },
    { name: "CIPHE",             icon: "Wrench" },
    { name: "TrustMark",         icon: "CheckCircle" },
  ],
  /** PLACEHOLDER — your Gas Safe / licence number, or null to hide */
  registrationNumber: null as string | null,
  /** PLACEHOLDER — workmanship guarantee length */
  warrantyMonths: 12,
} as const;

/* --------------------------------------------------------------------------
   8. SEO
   -------------------------------------------------------------------------- */
export const seo = {
  /** PLACEHOLDER — your live domain, no trailing slash.
   *  Must be the real production URL or OpenGraph previews will break. */
  url: "https://www.yourbusiness.co.uk",
  /** Shown in search results. Aim for under ~60 characters. */
  title: `${identity.name} | Emergency Plumbers in ${serviceAreas.primaryRegion}`,
  /** Aim for 150–160 characters. */
  description:
    `Trusted emergency plumbers in ${serviceAreas.primaryRegion}. ${hours.emergencyResponse} response, ` +
    `Gas Safe registered, ${trust.warrantyMonths}-month guarantee. Call ${PHONE_DISPLAY}.`,
  /** Social share image — place a 1200x630 image at public/images/og-image.jpg */
  ogImage: "/images/og-image.jpg",
} as const;

/* --------------------------------------------------------------------------
   Convenience barrel — import this for most needs:
     import { businessConfig } from "@/config/business";
   -------------------------------------------------------------------------- */
export const businessConfig = {
  identity,
  contact,
  address,
  addressOneLine,
  hours,
  serviceAreas,
  social,
  trust,
  seo,
  configStatus,
} as const;

export type BusinessConfig = typeof businessConfig;

/* Dev-only nudge so placeholder values can't quietly reach production. */
if (process.env.NODE_ENV === "development" && configStatus.hasPlaceholders) {
  console.warn(
    "\x1b[33m[business config]\x1b[0m Placeholder values are still in use. " +
      "Edit src/config/business.ts before deploying."
  );
}
