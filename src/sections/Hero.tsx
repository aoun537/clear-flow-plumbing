"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Clock, CheckCircle, AlertTriangle, Star } from "lucide-react";
import { BookingForm } from "@/components/shared/BookingForm";
import { businessConfig } from "@/config/business";

const { hours, serviceAreas, trust } = businessConfig;

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-transparent overflow-hidden isolate"
    >
      {/* ---- Background photograph -------------------------------------
          `priority` because this is the LCP element — without it Next
          lazy-loads it and the largest paint waits on the network.
          `sizes="100vw"` so the right resolution is served per device. */}
      <Image
        src="/images/hero-plumber.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-center"
      />

      {/* ---- Scrim stack -----------------------------------------------
          Three overlapping layers rather than one flat tint: an even
          darkening for overall contrast, a left-weighted gradient so the
          headline sits on near-solid colour while the photo stays visible
          on the right, and a bottom fade that blends into the page. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/45" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/70 to-ink/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-surface to-transparent"
      />

      {/* ---- Content ----------------------------------------------------
          pt reserves space for the fixed navbar so content can never slide
          up underneath it on short viewports. */}
      <div className="relative z-10 min-h-screen flex items-center pt-28 md:pt-32 pb-16 md:pb-20">
        <div className="w-full max-w-[1400px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left — copy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-emergency/20 border border-emergency/30 text-emergency px-4 py-2 rounded-full text-sm font-semibold mb-6"
              >
                <AlertTriangle className="w-4 h-4" />
                {hours.alwaysOpen
                  ? "Emergency line open 24/7"
                  : "Emergency line open now"}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-fluid-display font-extrabold text-white mb-5 text-balance"
                style={{ textShadow: "0 2px 24px rgba(0,0,0,0.7)" }}
              >
                {serviceAreas.primaryRegion}&apos;s fastest emergency plumbers
                — {hours.emergencyResponse} response
              </motion.h1>

              {/* Rating row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                className="flex items-center gap-2 mb-5"
              >
                <span className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </span>
                <span className="text-sm text-white/70">
                  Rated 5 stars by local customers
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                className="text-lg md:text-xl text-white/80 mb-8 max-w-xl"
                style={{ textShadow: "0 1px 12px rgba(0,0,0,0.6)" }}
              >
                24/7 plumbing, heating &amp; drainage. Fixed right, first time.
                Serving {serviceAreas.primaryRegion}
                {serviceAreas.secondaryRegion
                  ? ` & ${serviceAreas.secondaryRegion}`
                  : ""}
                .
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="grid grid-cols-3 gap-3 max-w-lg"
              >
                {[
                  { icon: Shield, label: "Gas Safe registered" },
                  { icon: Clock, label: `${hours.emergencyResponse} response` },
                  {
                    icon: CheckCircle,
                    label: `${trust.warrantyMonths}-month guarantee`,
                  },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="bg-white/10 backdrop-blur-md border border-white/15 rounded-xl p-3 text-center"
                  >
                    <Icon className="w-5 h-5 text-brand mx-auto mb-1" />
                    <span className="text-xs text-white/90 font-medium leading-tight block">
                      {label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — quote form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.8,
                type: "spring",
                stiffness: 100,
                damping: 16,
              }}
              className="lg:col-span-5"
            >
              <BookingForm />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
