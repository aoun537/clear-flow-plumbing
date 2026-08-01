import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { FAQs, CTA } from "@/sections";
import { buildFaqSchema } from "@/lib/schema";
import { faqs } from "@/config/content";
import { businessConfig } from "@/config/business";

const { identity, hours } = businessConfig;

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Common questions about ${identity.name} — response times, call-out fees, guarantees, accreditations and payment. ${hours.emergencyResponse} emergency response.`,
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <div id="content">
      {/* FAQPage schema belongs on the page that actually shows the FAQs.
          Emitting it site-wide would describe content Google can't find on
          the page it's crawling, which risks losing the rich result. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqSchema(faqs)),
        }}
      />
      <PageHeader
        crumb="FAQs"
        title="Frequently asked questions"
        intro="Response times, pricing, guarantees and everything else people ask us before booking."
      />
      <FAQs />
      <CTA />
    </div>
  );
}
