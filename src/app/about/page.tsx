import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { About, Certifications, Partners, Reviews, WhyChooseUs, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { identity, serviceAreas, trust } = businessConfig;

const yearsTrading = new Date().getFullYear() - identity.foundedYear;

export const metadata: Metadata = {
  title: "About Us",
  description: `${identity.name} has served ${serviceAreas.primaryRegion} since ${identity.foundedYear}. Gas Safe registered engineers, fixed pricing and a ${trust.warrantyMonths}-month workmanship guarantee.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="About"
        title={`${yearsTrading} years of looking after ${serviceAreas.primaryRegion}'s pipes`}
        intro={`${identity.name} has grown from a one-van operation into a team trusted by homeowners, landlords and businesses across the region.`}
      />
      <About />
      <WhyChooseUs />
      <Certifications />
      <Reviews />
      <Partners />
      <CTA />
    </div>
  );
}
