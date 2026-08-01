import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, AlertTriangle } from "lucide-react";
import { PageHeader, BookingForm } from "@/components/shared";
import { businessConfig, addressOneLine } from "@/config/business";

const { contact, hours, identity, serviceAreas } = businessConfig;

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get a free, no-obligation quote from ${identity.name}. Call ${contact.phone.display} or send us a message — ${hours.emergencyResponse} emergency response across ${serviceAreas.primaryRegion}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Contact"
        title="Get in touch"
        intro="Tell us what's wrong and we'll come back to you fast. No obligation, no call-out fee on emergency repairs you go ahead with."
      />

      <section className="pb-20 md:pb-28">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact details */}
            <div className="lg:col-span-5 space-y-4">
              {/* Emergency callout first — it's the most urgent path in. */}
              {hours.emergencyAvailable && (
                <a
                  href={contact.phone.href}
                  className="block rounded-2xl border-2 border-emergency bg-emergency/10 p-5 transition hover:bg-emergency/15"
                >
                  <span className="flex items-center gap-2 text-emergency font-semibold text-sm mb-1">
                    <AlertTriangle className="w-4 h-4" />
                    Emergency? Call now
                  </span>
                  <span className="block text-2xl font-extrabold text-fg">
                    {contact.phone.display}
                  </span>
                  <span className="block text-sm text-fg/60 mt-1">
                    {hours.emergencyResponse} response, 24/7
                  </span>
                </a>
              )}

              <div className="rounded-2xl border border-fg/10 bg-card p-5">
                <h2 className="text-lg font-bold text-fg mb-4">
                  Contact details
                </h2>
                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-fg/45 text-xs uppercase tracking-wide mb-0.5">
                        Phone
                      </span>
                      <a
                        href={contact.phone.href}
                        className="text-fg/80 hover:text-brand transition-colors"
                      >
                        {contact.phone.display}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="block text-fg/45 text-xs uppercase tracking-wide mb-0.5">
                        Email
                      </span>
                      <a
                        href={contact.emailHref}
                        className="text-fg/80 hover:text-brand transition-colors break-all"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-fg/45 text-xs uppercase tracking-wide mb-0.5">
                        Address
                      </span>
                      <address className="not-italic text-fg/80">
                        {addressOneLine}
                      </address>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-fg/45 text-xs uppercase tracking-wide mb-0.5">
                        Opening hours
                      </span>
                      <div className="text-fg/80 space-y-0.5">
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
                    </div>
                  </li>
                </ul>
              </div>

            </div>

            {/* Quote form */}
            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
