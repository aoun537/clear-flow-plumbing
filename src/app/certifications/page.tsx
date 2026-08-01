import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { Certifications, Partners, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { identity, trust } = businessConfig;

export const metadata: Metadata = {
  title: "Certifications & Accreditations",
  description: `${identity.name} is Gas Safe registered and accredited by ${trust.certifications
    .map((c) => c.name)
    .slice(0, 3)
    .join(", ")} and others. Fully insured, fully certified.`,
  alternates: { canonical: "/certifications" },
};

export default function CertificationsPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Certifications"
        title="Certified, registered and insured"
        intro="Every engineer is qualified and re-certified regularly. Here's who we're accredited by and where you can check us."
      />
      <Certifications />
      <Partners />
      <CTA />
    </div>
  );
}
