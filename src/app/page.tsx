import {
  Hero,
  Certifications,
  Services,
  WhyChooseUs,
  Projects,
  Reviews,
  Process,
  ServiceAreas,
  CTA,
} from "@/sections";

/* Home keeps only what earns its place above and just below the fold: the
   offer, proof, and a route into the deeper pages. About, the full service
   breakdown, coverage and FAQs each live on their own route now. */
export default function HomePage() {
  return (
    <div id="content">
      <Hero />
      <Certifications />
      <Services />
      <WhyChooseUs />
      <Projects />
      <Reviews />
      <Process />
      {/* Coverage before the final CTA — "do you cover me?" is the last
          question a visitor needs answered before they call. */}
      <ServiceAreas showAllLink />
      <CTA />
    </div>
  );
}
