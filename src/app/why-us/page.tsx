import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { WhyChooseUs, Certifications, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { identity, trust, serviceAreas } = businessConfig;

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: `Fixed prices, Gas Safe registered engineers and a ${trust.warrantyMonths}-month workmanship guarantee. Why ${serviceAreas.primaryRegion} chooses ${identity.name}.`,
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Why choose us"
        title="No hidden fees, no surprises"
        intro={`Quoted before we start, carried out by certified engineers, and guaranteed for ${trust.warrantyMonths} months.`}
      />
      <WhyChooseUs />
      <Certifications />
      <CTA />
    </div>
  );
}
