import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { ServiceAreas, Projects, CTA } from "@/sections";
import { businessConfig, addressOneLine } from "@/config/business";
import { MapPin, Clock, Phone, Mail } from "lucide-react";

const { serviceAreas, address, hours, contact, identity } = businessConfig;

const totalAreas = serviceAreas.primary.length + serviceAreas.secondary.length;

export const metadata: Metadata = {
  title: "Areas We Cover",
  description: `${identity.name} covers ${totalAreas}+ areas across ${serviceAreas.primaryRegion}${
    serviceAreas.secondaryRegion ? ` and ${serviceAreas.secondaryRegion}` : ""
  }, with a ${hours.emergencyResponse} emergency response.`,
  alternates: { canonical: "/locations" },
};

const mapSrc = `https://maps.google.com/maps?q=${address.geo.lat},${address.geo.lng}&z=13&output=embed`;

export default function LocationsPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Locations"
        title={`Covering ${serviceAreas.primaryRegion}${
          serviceAreas.secondaryRegion ? ` & ${serviceAreas.secondaryRegion}` : ""
        }`}
        intro={`${totalAreas}+ areas covered, with engineers based locally so we're never far away.`}
      />

      {/* Base + map */}
      <section className="pb-16 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold text-fg">Where we&apos;re based</h2>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                  <address className="not-italic text-fg/70">
                    {addressOneLine}
                  </address>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                  <div className="text-fg/70 space-y-0.5">
                    {hours.alwaysOpen ? (
                      <span>Open 24 hours, 7 days a week</span>
                    ) : (
                      hours.schedule.map((slot) => (
                        <div key={slot.label}>
                          <span className="text-fg/45">{slot.label}:</span>{" "}
                          {slot.open && slot.close
                            ? `${slot.open}–${slot.close}`
                            : "Closed"}
                        </div>
                      ))
                    )}
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand flex-shrink-0" />
                  <a
                    href={contact.phone.href}
                    className="text-fg/70 hover:text-brand transition-colors"
                  >
                    {contact.phone.display}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand flex-shrink-0" />
                  <a
                    href={contact.emailHref}
                    className="text-fg/70 hover:text-brand transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 rounded-2xl overflow-hidden border border-fg/10">
              <iframe
                src={mapSrc}
                title={`Map showing the location of ${identity.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-[320px] md:h-[400px] border-0"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceAreas />
      <Projects />
      <CTA />
    </div>
  );
}
