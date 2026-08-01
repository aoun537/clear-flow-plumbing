"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Lock, Shield, Award, MapPin, Phone } from "lucide-react";
import { BentoGrid } from "@/components/bento";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion";
import { businessConfig } from "@/config/business";

const { contact, hours, serviceAreas, trust } = businessConfig;

const reasons = [
  {
    title: "Fixed price guarantee",
    description: "No hidden fees. Quote agreed before we start.",
    icon: Lock,
  },
  {
    title: `${trust.warrantyMonths}-month workmanship warranty`,
    description: `All work guaranteed for ${trust.warrantyMonths} months.`,
    icon: Shield,
  },
  {
    title: "Certified & insured engineers",
    description: "Fully accredited, fully insured, every job.",
    icon: Award,
  },
  {
    title: `Local ${serviceAreas.primaryRegion} team`,
    description: "We know your area. We know your pipes.",
    icon: MapPin,
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <BentoGrid>
          <FadeIn className="md:col-span-8 lg:col-span-7">
            <div className="relative h-full bg-gradient-to-br from-ink to-slate-800 border-2 border-emergency rounded-2xl p-8 overflow-hidden">
              <motion.div
                aria-hidden="true"
                className="absolute inset-0 border-2 border-emergency rounded-2xl pointer-events-none"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <AlertTriangle className="w-12 h-12 text-emergency mb-4" />
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-4 text-balance">
                Emergency response in {hours.emergencyResponse} — or we pay your
                call-out fee
              </h3>
              <p className="text-white/70 mb-6">
                {hours.alwaysOpen
                  ? "Available 24/7, 365 days a year."
                  : "Emergency cover available around the clock."}{" "}
                No hidden charges. No excuses.
              </p>
              <a
                href={contact.phone.href}
                className="inline-flex items-center gap-2 bg-emergency hover:brightness-110 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-[1.02]"
              >
                <Phone className="w-4 h-4" /> {contact.phone.display}
              </a>
            </div>
          </FadeIn>

          <StaggerContainer className="md:col-span-8 lg:col-span-5 flex flex-col gap-4">
            {reasons.map((reason) => (
              <StaggerItem key={reason.title}>
                <div className="bg-card border border-fg/10 rounded-2xl p-5 shadow-soft hover:shadow-lift transition-all hover:-translate-y-1 group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0 group-hover:bg-brand/20 transition-colors">
                      <reason.icon className="w-5 h-5 text-brand" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-fg mb-1">
                        {reason.title}
                      </h4>
                      <p className="text-sm text-fg/60">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </BentoGrid>
      </div>
    </section>
  );
}
