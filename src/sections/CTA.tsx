"use client";

import { motion } from "framer-motion";
import { Phone, Send, Clock, ShieldCheck } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { businessConfig } from "@/config/business";

const { contact, hours, serviceAreas, trust } = businessConfig;

export function CTA() {
  const scrollToForm = () =>
    document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="cta"
      className="py-24 md:py-32 bg-transparent relative overflow-hidden isolate"
    >
      {/* Layered ambient glow — decorative only */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand/10 via-transparent to-brand/10"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]"
      />

      <div className="max-w-[900px] mx-auto px-4 md:px-6 relative text-center">
        <FadeIn>
          {hours.emergencyAvailable && (
            <div className="inline-flex items-center gap-2 bg-emergency/15 border border-emergency/30 text-emergency px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emergency opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emergency" />
              </span>
              Emergency line open now
            </div>
          )}

          <h2 className="text-fluid-h2 font-bold text-white mb-4 text-balance">
            Need a plumber in {serviceAreas.primaryRegion}?
            <br className="hidden sm:block" /> We&apos;re {hours.emergencyResponse} away.
          </h2>

          <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto text-balance">
            Emergency or routine — we&apos;ll be there. Fast, fixed, guaranteed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={contact.phone.href}
              className="inline-flex items-center justify-center gap-2 bg-emergency text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:brightness-110 shadow-lift"
            >
              <Phone className="w-5 h-5" /> {contact.phone.display}
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToForm}
              className="inline-flex items-center justify-center gap-2 bg-fg/10 hover:bg-fg/15 border border-fg/20 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all"
            >
              <Send className="w-5 h-5" /> Get a free quote
            </motion.button>
          </div>

          {/* Reassurance strip — reduces friction right at the decision point */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/50">
            <span className="inline-flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand" />
              {hours.alwaysOpen ? "Open 24/7" : `${hours.emergencyResponse} response`}
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand" />
              {trust.warrantyMonths}-month workmanship guarantee
            </span>
            <span className="inline-flex items-center gap-2">
              <Send className="w-4 h-4 text-brand" />
              No-obligation quotes
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
