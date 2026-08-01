/* ===========================================================================
   SITE NAVIGATION
   ===========================================================================
   Single source of truth for every route. The navbar menu, the footer and the
   sitemap all read from here — add a page once and it appears in all three.
   =========================================================================== */

export interface NavLink {
  label: string;
  href: string;
  /** Shown under the label in the menu overlay. */
  description: string;
}

export interface NavGroup {
  heading: string;
  links: NavLink[];
}

export const navGroups: NavGroup[] = [
  {
    heading: "Main",
    links: [
      { label: "Home", href: "/", description: "Emergency plumbing, 24/7" },
      { label: "Services", href: "/services", description: "Everything we cover" },
      { label: "About us", href: "/about", description: "Our story and team" },
      { label: "Contact", href: "/contact", description: "Get a free quote" },
    ],
  },
  {
    heading: "Our work",
    links: [
      { label: "Recent projects", href: "/projects", description: "Before and after" },
      { label: "Reviews", href: "/reviews", description: "What customers say" },
      { label: "Certifications", href: "/certifications", description: "Accreditations we hold" },
    ],
  },
  {
    heading: "How we work",
    links: [
      { label: "Our process", href: "/process", description: "From call to guarantee" },
      { label: "Why choose us", href: "/why-us", description: "Fixed prices, guaranteed work" },
      { label: "Who we serve", href: "/who-we-serve", description: "Homes, landlords, business" },
    ],
  },
  {
    heading: "Coverage & help",
    links: [
      { label: "Areas we cover", href: "/locations", description: "Where we operate" },
      { label: "FAQs", href: "/faqs", description: "Common questions answered" },
    ],
  },
];

/** Flat list — used by the sitemap and for active-state matching. */
export const allNavLinks: NavLink[] = navGroups.flatMap((g) => g.links);

/** The handful shown inline on wide screens, before the menu button. */
export const primaryLinks: NavLink[] = [
  allNavLinks[1], // Services
  allNavLinks[2], // About
  allNavLinks[11], // Areas we cover
  allNavLinks[3], // Contact
];
