/* ===========================================================================
   SITE CONTENT
   ===========================================================================
   All marketing copy lives here. Business identity (name, phone, address)
   lives in ./business.ts and is imported where needed, so town and region
   names below stay in sync automatically.
   =========================================================================== */

import type { Review, Project } from "@/types";
import { serviceAreas, trust, identity, hours } from "./business";

const REGION = serviceAreas.primaryRegion;

/** Pick the nth service area, falling back to the region name. */
const area = (i: number) => serviceAreas.primary[i] ?? REGION;

/* --------------------------------------------------------------------------
   Services offered — drives the quote form dropdown and the footer links.
   -------------------------------------------------------------------------- */
export const serviceTypes = [
  "Emergency Plumbing",
  "Residential Plumbing",
  "Commercial Plumbing",
  "Boiler Repair",
  "Heating & Gas",
  "Drainage",
  "Bathroom Installation",
  "Gas Safety Certificate",
];

/* --------------------------------------------------------------------------
   Detailed service breakdown — the expandable Services section.
   `icon` values are lucide-react icon names.
   -------------------------------------------------------------------------- */
export const serviceDetails = [
  {
    id: "residential",
    title: "Residential Plumbing",
    icon: "Home",
    description:
      "Complete home plumbing services from leaky taps to full renovations.",
    subservices: [
      { name: "Leak Detection & Repair", icon: "Droplets" },
      { name: "Tap Installation & Repair", icon: "Droplets" },
      { name: "Toilet Repair & Replacement", icon: "Toilet" },
      { name: "Pipe Replacement & Relining", icon: "Pipe" },
      { name: "Bathroom Installation", icon: "Bath" },
      { name: "Drain Unblocking", icon: "Waves" },
    ],
  },
  {
    id: "commercial",
    title: "Commercial Plumbing",
    icon: "Building",
    description:
      "Professional plumbing for offices, retail, restaurants and more.",
    subservices: [
      { name: "Maintenance Contracts", icon: "ClipboardList" },
      { name: "Office Fit-outs", icon: "Building2" },
      { name: "Retail Plumbing", icon: "Store" },
      { name: "Restaurant Compliance", icon: "Utensils" },
      { name: "Water Heater Installation", icon: "Thermometer" },
    ],
  },
  {
    id: "emergency",
    title: "Emergency Plumbing",
    icon: "AlertTriangle",
    description: `24/7 emergency response. ${hours.emergencyResponse} or less.`,
    isEmergency: true,
    subservices: [
      { name: "Burst Pipes", icon: "AlertTriangle" },
      { name: "Blocked Drains", icon: "Ban" },
      { name: "Gas Leaks", icon: "Flame" },
      { name: "No Hot Water", icon: "Thermometer" },
      { name: "Overflowing Toilets", icon: "Toilet" },
    ],
  },
  {
    id: "heating",
    title: "Heating & Gas",
    icon: "Flame",
    description: "Boilers, radiators, gas safety certificates and more.",
    subservices: [
      { name: "Boiler Repair & Installation", icon: "Flame" },
      { name: "Radiator Service & Replacement", icon: "Radiator" },
      { name: "Power Flushing", icon: "Zap" },
      { name: "Gas Safety Certificates (CP12)", icon: "Shield" },
      { name: "Underfloor Heating", icon: "Grid" },
    ],
  },
];

/* --------------------------------------------------------------------------
   Trust & accreditation — sourced from business config so there's one list.
   -------------------------------------------------------------------------- */
export const certifications = trust.certifications;

/** Review platforms and trade bodies shown in the scrolling partner strip. */
export const partners = [
  "Trustpilot",
  "Checkatrade",
  "Rated People",
  "Which? Trusted Trader",
  "Gas Safe Register",
  "WaterSafe",
];

/* --------------------------------------------------------------------------
   ⚠️  SAMPLE REVIEWS — NOT REAL CUSTOMERS. REPLACE BEFORE YOU PUBLISH.
   ⚠️
   ⚠️  These were written as design placeholders so the section looks right
   ⚠️  while you build. The names and stories are invented.
   ⚠️
   ⚠️  Publishing them as genuine testimonials is illegal in the UK: the
   ⚠️  Digital Markets, Competition and Consumers Act 2024 makes fake reviews
   ⚠️  a banned practice, enforceable by the CMA with fines of up to 10% of
   ⚠️  global turnover — and it applies to the trader who publishes them.
   ⚠️
   ⚠️  Swap in real reviews before launch. The quickest compliant route is to
   ⚠️  copy genuine Google or Checkatrade reviews verbatim, using the
   ⚠️  reviewer's display name exactly as it appears on that platform.
   -------------------------------------------------------------------------- */
export const reviews: Review[] = [
  {
    id: "1",
    name: "Sarah M.",
    text: "Our boiler packed in on the coldest night of the year with two young kids in the house. ClearFlow had an engineer with us inside the hour. He was polite, explained exactly what had failed and why, and had the heating back on before midnight. Genuinely can't fault them.",
    rating: 5,
    service: "Boiler Repair",
    date: "2026-05-15",
    source: "Google",
  },
  {
    id: "2",
    name: "James T.",
    text: "Rang at 2am with water coming through the kitchen ceiling. Someone answered straight away — no answering service, an actual person. They isolated the leak, made it safe that night and came back the next morning to do the repair properly. Lifesavers.",
    rating: 5,
    service: "Emergency Plumbing",
    date: "2026-04-22",
    source: "Trustpilot",
  },
  {
    id: "3",
    name: "Priya R.",
    text: "I manage six rental properties and ClearFlow handle all of them now. Certificates come through on time every year without me chasing, and the tenants always say the engineers are tidy and respectful. That's worth a lot to me.",
    rating: 5,
    service: "Gas Safety",
    date: "2026-05-28",
    source: "Checkatrade",
  },
  {
    id: "4",
    name: "David K.",
    text: "Full bathroom refit. Quote was itemised and honest, and the final bill matched it to the penny — no mystery extras. They laid dust sheets every morning and hoovered before leaving. The tiling is spot on.",
    rating: 5,
    service: "Bathroom Installation",
    date: "2026-03-10",
    source: "Google",
  },
  {
    id: "5",
    name: "Lisa P.",
    text: "Blocked drain that two other firms had a go at and gave up on. ClearFlow put a camera down, found tree roots in the main run, and jetted it clear in about two hours. Should have called them first and saved myself a fortnight.",
    rating: 5,
    service: "Drainage",
    date: "2026-05-03",
    source: "Trustpilot",
  },
  {
    id: "6",
    name: "Robert H.",
    text: "Good, reliable outfit and their maintenance contract is fair value for a site our size. Only reason it's four stars is one appointment got pushed back a day at short notice — they did ring ahead to tell me, mind, and sorted it the next morning.",
    rating: 4,
    service: "Commercial",
    date: "2026-04-18",
    source: "Checkatrade",
  },
];

/* --------------------------------------------------------------------------
   PROJECT GALLERY
   Add `beforeImage` to any entry to turn its card into a draggable
   before/after slider. Replace the titles and images with your own work.
   -------------------------------------------------------------------------- */
export const projects: Project[] = [
  {
    id: "1",
    title: "Full Bathroom Refit",
    location: area(0),
    serviceType: "Bathroom Installation",
    category: "residential",
    image: "/images/project-bathroom.jpg",
    beforeImage: "/images/project-bathroom-before.jpg",
    completed: true,
    completionDate: "2026-04-15",
  },
  {
    id: "2",
    title: "Burst Pipe — Emergency Callout",
    location: area(1),
    serviceType: "Emergency Plumbing",
    category: "emergency",
    image: "/images/project-leak.jpg",
    beforeImage: "/images/project-leak-before.jpg",
    completed: true,
    completionDate: "2026-05-10",
  },
  {
    id: "3",
    title: "Restaurant Kitchen Plumbing",
    location: area(2),
    serviceType: "Commercial Plumbing",
    category: "commercial",
    image: "/images/project-commercial.jpg",
    completed: true,
    completionDate: "2026-03-20",
  },
  {
    id: "4",
    title: "Combi Boiler Replacement",
    location: area(3),
    serviceType: "Heating & Gas",
    category: "residential",
    image: "/images/project-boiler.jpg",
    completed: true,
    completionDate: "2026-02-28",
  },
  {
    id: "5",
    title: "Blocked Main Drain Clearance",
    location: area(4),
    serviceType: "Drainage",
    category: "emergency",
    image: "/images/project-drain.jpg",
    completed: true,
    completionDate: "2026-05-22",
  },
  {
    id: "6",
    title: "Level-Access Wet Room Install",
    location: area(5),
    serviceType: "Bathroom Installation",
    category: "residential",
    image: "/images/project-install.jpg",
    completed: true,
    completionDate: "2026-01-15",
  },
];

/* --------------------------------------------------------------------------
   FAQs — also emitted as FAQPage schema markup, so these can appear directly
   in Google results. Keep answers factual and specific.
   -------------------------------------------------------------------------- */
export const faqs = [
  {
    question: "How quickly can you respond to emergencies?",
    answer: `We aim to be with you within ${hours.emergencyResponse} for emergency calls across ${REGION}. Our team is on standby 24/7, 365 days a year.`,
  },
  {
    question: "Do you charge a call-out fee?",
    answer:
      "For emergency calls there's no call-out fee if you go ahead with the repair. For routine appointments we offer free, no-obligation quotes.",
  },
  {
    question: "Are your engineers qualified and insured?",
    answer:
      "Yes. All our gas engineers are Gas Safe registered and regularly re-certified, and we carry full public liability insurance.",
  },
  {
    question: "What areas do you cover?",
    answer: `We cover all of ${REGION}${
      serviceAreas.secondaryRegion ? ` and ${serviceAreas.secondaryRegion}` : ""
    }, including all surrounding neighbourhoods. See the service areas section for the full list.`,
  },
  {
    question: "Do you offer guarantees on your work?",
    answer: `All our workmanship comes with a ${trust.warrantyMonths}-month guarantee. If the same issue recurs within ${trust.warrantyMonths} months due to our work, we'll fix it free of charge.`,
  },
  {
    question: "Can you handle commercial plumbing?",
    answer: `Yes — we have a dedicated commercial division serving offices, retail, restaurants and property management companies across ${REGION}.`,
  },
  {
    question: "How do I book a non-emergency appointment?",
    answer:
      "Fill in the quote form on this page or give us a call. We offer flexible scheduling including evenings and weekends.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, card, and bank transfer. Commercial clients can set up monthly invoicing.",
  },
];

/* --------------------------------------------------------------------------
   Supporting sections
   -------------------------------------------------------------------------- */
export const whyChooseUs = [
  {
    title: "Fixed price guarantee",
    description: "No hidden fees. Quote agreed before we start.",
    icon: "Lock",
  },
  {
    title: `${trust.warrantyMonths}-month workmanship warranty`,
    description: `All work guaranteed for ${trust.warrantyMonths} months.`,
    icon: "Shield",
  },
  {
    title: "Certified & insured engineers",
    description: "Fully accredited and insured.",
    icon: "Award",
  },
  {
    title: `Local ${REGION} team`,
    description: "We know your area. We know your pipes.",
    icon: "MapPin",
  },
];

export const whoWeServe = [
  { title: "Homeowners", description: "From leaky taps to full bathroom renovations.", icon: "Home" },
  { title: "Landlords", description: "Reliable service for your properties. Certificates included.", icon: "Key" },
  { title: "Estate Agents", description: "Quick turnaround for sales and lettings.", icon: "Building2" },
  { title: "Property Managers", description: "Maintenance contracts for multiple properties.", icon: "ClipboardList" },
  { title: "Restaurants & Retail", description: "Commercial compliance and emergency cover.", icon: "Store" },
  { title: "Facilities Management", description: "Scheduled maintenance and 24/7 support.", icon: "Settings" },
];

export const processSteps = [
  { number: "01", title: "Book", description: "Call or fill in the form. We answer 24/7.", icon: "Phone" },
  { number: "02", title: "Diagnose", description: `Expert assessment within ${hours.emergencyResponse}.`, icon: "Search" },
  { number: "03", title: "Fix", description: "Repair completed with quality parts.", icon: "Wrench" },
  { number: "04", title: "Guarantee", description: `${trust.warrantyMonths}-month warranty + follow-up.`, icon: "ShieldCheck" },
];

/** Company milestones. PLACEHOLDER — swap for your own history. */
export const timeline = [
  { year: String(identity.foundedYear), event: `Founded in ${REGION}` },
  { year: String(identity.foundedYear + 4), event: "Expanded our coverage area" },
  { year: String(identity.foundedYear + 8), event: "24/7 emergency service launched" },
  { year: String(identity.foundedYear + 14), event: "Commercial division opened" },
  { year: "2024", event: `Serving all of ${REGION}` },
];
