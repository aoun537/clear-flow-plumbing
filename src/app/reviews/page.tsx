import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { Reviews, Partners, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { serviceAreas, identity } = businessConfig;

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Read reviews from ${identity.name} customers across ${serviceAreas.primaryRegion}. Rated on Google, Trustpilot and Checkatrade.`,
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Reviews"
        title="What our customers say"
        intro={`Feedback from homeowners, landlords and businesses across ${serviceAreas.primaryRegion}.`}
      />
      <Reviews />
      <Partners />
      <CTA />
    </div>
  );
}
