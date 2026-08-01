import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { Process, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { identity, hours, trust } = businessConfig;

export const metadata: Metadata = {
  title: "Our Process",
  description: `How ${identity.name} works: book 24/7, diagnosis within ${hours.emergencyResponse}, repair with quality parts, and a ${trust.warrantyMonths}-month workmanship guarantee.`,
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Our process"
        title="From your first call to a guaranteed fix"
        intro={`Four steps, no surprises. You'll know the price before we start and the work is covered for ${trust.warrantyMonths} months.`}
      />
      <Process />
      <CTA />
    </div>
  );
}
