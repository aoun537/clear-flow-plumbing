import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { WhoWeServe, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { identity, serviceAreas } = businessConfig;

export const metadata: Metadata = {
  title: "Who We Serve",
  description: `${identity.name} works with homeowners, landlords, estate agents, property managers, restaurants and facilities teams across ${serviceAreas.primaryRegion}.`,
  alternates: { canonical: "/who-we-serve" },
};

export default function WhoWeServePage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Who we serve"
        title="Homes, rentals and commercial premises"
        intro="Whether it's a single dripping tap or a maintenance contract across a portfolio, we work the same way."
      />
      <WhoWeServe />
      <CTA />
    </div>
  );
}
