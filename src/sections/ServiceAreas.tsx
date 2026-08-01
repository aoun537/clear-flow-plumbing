"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { businessConfig } from "@/config/business";

const { serviceAreas, hours } = businessConfig;

const totalAreas = serviceAreas.primary.length + serviceAreas.secondary.length;

function AreaChips({
  areas,
  staggerStep,
}: {
  areas: readonly string[];
  staggerStep: number;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {areas.map((area, i) => (
        <motion.span
          key={area}
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          // Cap the stagger so a long area list doesn't take seconds to finish.
          transition={{ delay: Math.min(i * staggerStep, 0.6), duration: 0.3 }}
          className="px-3 py-1.5 rounded-full text-xs font-medium border border-fg/10 bg-fg/5 text-white/70 hover:bg-brand/20 hover:border-brand hover:text-white transition-all cursor-default"
        >
          {area}
        </motion.span>
      ))}
    </div>
  );
}

interface ServiceAreasProps {
  /**
   * Show a link through to /locations. Enable on pages that summarise
   * coverage (home); leave off on /locations itself, where it would be a
   * link to the page you're already on.
   */
  showAllLink?: boolean;
}

export function ServiceAreas({ showAllLink = false }: ServiceAreasProps) {
  const { primaryRegion, secondaryRegion, primary, secondary } = serviceAreas;

  return (
    <section id="areas" className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <FadeIn>
            <h2 className="text-fluid-h2 font-bold text-white mb-6 text-balance">
              Serving all of {primaryRegion}
              {secondaryRegion ? ` & ${secondaryRegion}` : ""}
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-lg">
              Wherever you are in {primaryRegion}
              {secondaryRegion ? ` or ${secondaryRegion}` : ""}, we&apos;re never
              more than {hours.emergencyResponse} away.
            </p>
            <div className="flex flex-wrap gap-8">
              <div>
                <div className="text-3xl font-extrabold text-brand">
                  {totalAreas}+
                </div>
                <div className="text-sm text-white/60">Areas covered</div>
              </div>
              <div>
                <div className="text-3xl font-extrabold text-brand">
                  {hours.emergencyResponse}
                </div>
                <div className="text-sm text-white/60">Max response</div>
              </div>
            </div>

            {showAllLink && (
              <Link
                href="/locations"
                className="group mt-8 inline-flex items-center gap-2 rounded-xl border border-fg/20 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-brand hover:bg-brand/10 hover:text-brand"
              >
                See all areas &amp; where we&apos;re based
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </FadeIn>

          <FadeIn delay={0.15}>
            <div>
              <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {primaryRegion}
              </h3>
              <div className="mb-6">
                <AreaChips areas={primary} staggerStep={0.015} />
              </div>

              {secondaryRegion && secondary.length > 0 && (
                <>
                  <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <MapPin className="w-4 h-4" /> {secondaryRegion}
                  </h3>
                  <AreaChips areas={secondary} staggerStep={0.03} />
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
