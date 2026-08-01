import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { Services, ServiceDetails, Process, WhoWeServe, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { serviceAreas, identity, hours } = businessConfig;

export const metadata: Metadata = {
  title: "Plumbing & Heating Services",
  description: `Emergency plumbing, boiler repair, heating, drainage and bathroom installation across ${serviceAreas.primaryRegion}. ${hours.emergencyResponse} emergency response from ${identity.name}.`,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Services"
        title="Plumbing, heating & drainage — done properly"
        intro={`From a dripping tap to a full bathroom refit, we cover every job across ${serviceAreas.primaryRegion}. Emergency cover runs 24/7 with a ${hours.emergencyResponse} response.`}
      />
      <Services />
      <ServiceDetails />
      <WhoWeServe />
      <Process />
      <CTA />
    </div>
  );
}
