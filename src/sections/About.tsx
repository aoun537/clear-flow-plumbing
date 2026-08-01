"use client";

import { Calendar, Wrench, Star } from "lucide-react";
import { BentoGrid } from "@/components/bento";
import { FadeIn, CountUp } from "@/components/motion";
import { timeline } from "@/config/content";
import { businessConfig } from "@/config/business";

const { identity, serviceAreas, trust } = businessConfig;

const yearsTrading = new Date().getFullYear() - identity.foundedYear;

/* PLACEHOLDER STATS — replace `jobsCompleted` and `satisfactionRate` with your
   real figures, or delete those two tiles. Don't publish numbers you can't
   substantiate; unverifiable claims are a advertising-standards risk. */
const jobsCompleted = 50000;
const satisfactionRate = 98;

export function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <BentoGrid>
          <FadeIn className="md:col-span-8 lg:col-span-6">
            <h2 className="text-fluid-h2 font-bold text-fg mb-6 text-balance">
              {yearsTrading}+ years keeping {serviceAreas.primaryRegion} flowing
            </h2>
            {/* PLACEHOLDER COPY — rewrite this with your own company story. */}
            <p className="text-lg text-fg/70 leading-relaxed mb-6">
              Founded in {identity.foundedYear} in {serviceAreas.primaryRegion},{" "}
              {identity.name} has grown from a one-van operation into one of the
              area&apos;s most trusted plumbing and heating services. Every job
              is backed by our {trust.warrantyMonths}-month workmanship
              guarantee. We&apos;re not just plumbers — we&apos;re your
              neighbours.
            </p>
            {/* hover:text-card, not text-ink — on hover the fill becomes `fg`,
                so the label must be the opposite of fg in BOTH themes. */}
            <button
              onClick={() =>
                document
                  .querySelector("#hero")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 border-2 border-fg/25 text-fg px-6 py-3 rounded-xl font-semibold hover:bg-fg hover:text-card hover:border-fg transition-all"
            >
              Get in touch
            </button>
          </FadeIn>

          <div className="md:col-span-8 lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FadeIn delay={0.1}>
              <div className="h-full bg-card border border-fg/10 rounded-2xl p-6 shadow-soft hover:shadow-lift transition-all text-center group hover:-translate-y-1">
                <Calendar className="w-8 h-8 text-brand mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-2xl lg:text-3xl font-extrabold text-fg tabular-nums tracking-tight">
                  {identity.foundedYear}
                </div>
                <div className="text-sm text-fg/60 mt-1">Year founded</div>
              </div>
            </FadeIn>

            <FadeIn delay={0.18}>
              <div className="h-full bg-card border border-fg/10 rounded-2xl p-6 shadow-soft hover:shadow-lift transition-all text-center group hover:-translate-y-1">
                <Wrench className="w-8 h-8 text-brand mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-2xl lg:text-3xl font-extrabold text-fg tabular-nums tracking-tight">
                  <CountUp end={jobsCompleted} suffix="+" compact />
                </div>
                <div className="text-sm text-fg/60 mt-1">Jobs completed</div>
              </div>
            </FadeIn>

            <FadeIn delay={0.26}>
              <div className="h-full bg-card border border-fg/10 rounded-2xl p-6 shadow-soft hover:shadow-lift transition-all text-center group hover:-translate-y-1">
                <Star className="w-8 h-8 text-brand mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-2xl lg:text-3xl font-extrabold text-fg tabular-nums tracking-tight">
                  <CountUp end={satisfactionRate} suffix="%" />
                </div>
                <div className="text-sm text-fg/60 mt-1">
                  Satisfaction rate
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn className="md:col-span-8 lg:col-span-12">
            <div className="bg-fg/5 border border-fg/10 rounded-2xl p-6 md:p-8 shadow-soft mt-4">
              <h3 className="text-lg font-bold text-fg mb-6">Our story</h3>
              <div className="flex flex-col md:flex-row gap-4 md:gap-0 md:justify-between overflow-x-auto pb-4">
                {timeline.map((item, index) => (
                  <div
                    key={item.year}
                    className="flex md:flex-col items-center gap-3 md:text-center md:flex-1 relative"
                  >
                    {index > 0 && (
                      <div
                        aria-hidden="true"
                        className="hidden md:block absolute left-0 top-6 w-full h-0.5 bg-brand/20 -translate-x-1/2"
                      />
                    )}
                    <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center flex-shrink-0 relative z-10">
                      <span className="text-sm font-bold text-brand">
                        {item.year}
                      </span>
                    </div>
                    <span className="text-sm text-fg/70 md:mt-2">
                      {item.event}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </BentoGrid>
      </div>
    </section>
  );
}
