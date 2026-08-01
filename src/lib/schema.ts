import { businessConfig } from "@/config/business";

/** schema.org wants full day names; the config stores two-letter codes. */
const DAY_NAMES: Record<string, string> = {
  Mo: "Monday",
  Tu: "Tuesday",
  We: "Wednesday",
  Th: "Thursday",
  Fr: "Friday",
  Sa: "Saturday",
  Su: "Sunday",
};

const ALL_DAYS = Object.values(DAY_NAMES);

/**
 * Builds the LocalBusiness JSON-LD block that Google reads for local search,
 * the map pack and rich results. Everything is derived from
 * `src/config/business.ts` — there is nothing to edit here.
 */
export function buildLocalBusinessSchema() {
  const { identity, contact, address, hours, serviceAreas, social, seo, trust } =
    businessConfig;

  const sameAs = Object.values(social).filter(
    (url): url is string => typeof url === "string" && url.length > 0
  );

  const openingHoursSpecification = hours.alwaysOpen
    ? [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ALL_DAYS,
          opens: "00:00",
          closes: "23:59",
        },
      ]
    : hours.schedule
        .filter((slot) => slot.open && slot.close)
        .map((slot) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: slot.days.map((d) => DAY_NAMES[d]).filter(Boolean),
          opens: slot.open,
          closes: slot.close,
        }));

  const areaServed = [
    serviceAreas.primaryRegion,
    ...serviceAreas.primary,
    ...(serviceAreas.secondaryRegion ? [serviceAreas.secondaryRegion] : []),
    ...serviceAreas.secondary,
  ]
    .filter(Boolean)
    .map((name) => ({ "@type": "Place", name }));

  return {
    "@context": "https://schema.org",
    // `Plumber` is a recognised LocalBusiness subtype. If you change trade,
    // swap this for the matching schema.org type (e.g. "Electrician", "HVACBusiness").
    "@type": "Plumber",
    "@id": `${seo.url}/#business`,
    name: identity.name,
    legalName: identity.legalName,
    description: seo.description,
    url: seo.url,
    telephone: contact.phone.e164,
    email: contact.email,
    image: `${seo.url}${seo.ogImage}`,
    foundingDate: String(identity.foundedYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.locality,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: address.geo.lat,
      longitude: address.geo.lng,
    },
    openingHoursSpecification,
    areaServed,
    ...(sameAs.length > 0 && { sameAs }),
    ...(trust.registrationNumber && {
      identifier: {
        "@type": "PropertyValue",
        name: "Registration Number",
        value: trust.registrationNumber,
      },
    }),
  };
}

/**
 * FAQPage schema — makes your FAQ answers eligible to appear directly in
 * Google results. Pass the same array the FAQ section renders.
 */
export function buildFaqSchema(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
