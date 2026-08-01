"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { FadeIn } from '@/components/motion';
import { reviews } from '@/config/content';
import { businessConfig } from '@/config/business';

const { serviceAreas } = businessConfig;

/* PLACEHOLDER — set this to your real total review count, or delete the line
   that renders it. Don't publish a figure you can't evidence. */
const totalReviewCount = '2,400+';

const coverage = serviceAreas.secondaryRegion
  ? `${serviceAreas.primaryRegion} & ${serviceAreas.secondaryRegion}`
  : serviceAreas.primaryRegion;

const filters = ['All', 'Emergency', 'Installation', 'Repair', 'Gas Safety', 'Drainage', 'Commercial'];

export function Reviews() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredReviews = activeFilter === 'All'
    ? reviews
    : reviews.filter(r => {
        if (activeFilter === 'Emergency') return r.service.includes('Emergency');
        if (activeFilter === 'Installation') return r.service.includes('Installation') || r.service.includes('Bathroom');
        if (activeFilter === 'Repair') return r.service.includes('Repair') || r.service.includes('Boiler');
        if (activeFilter === 'Gas Safety') return r.service.includes('Gas');
        if (activeFilter === 'Drainage') return r.service.includes('Drain');
        if (activeFilter === 'Commercial') return r.service.includes('Commercial');
        return true;
      });

  return (
    <section id="reviews" className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <FadeIn>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight text-fg text-center mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-fg/60 text-center mb-8">Trusted by customers across {coverage}</p>
        </FadeIn>

        {/* Aggregate Score */}
        <FadeIn delay={0.1}>
          <div className="bg-card border border-fg/10 rounded-2xl p-8 shadow-soft mb-8 max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-6xl font-extrabold text-fg">4.9</span>
              <span className="text-2xl text-fg/50">/5</span>
            </div>
            <div className="flex items-center justify-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-6 h-6 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-fg/60">From <strong className="text-fg">{totalReviewCount}</strong> reviews across {serviceAreas.primaryRegion}</p>
            <div className="flex items-center justify-center gap-4 mt-4 text-sm text-fg/40">
              <span>Trustpilot</span>
              <span>·</span>
              <span>Google</span>
              <span>·</span>
              <span>Checkatrade</span>
            </div>
          </div>
        </FadeIn>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-brand text-brand-foreground'
                  : 'bg-card text-fg/60 hover:text-fg border border-fg/15'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Review Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((review) => (
              <motion.div
                key={review.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-card border border-fg/10 rounded-2xl p-6 shadow-soft hover:shadow-lift transition-all"
              >
                <Quote className="w-8 h-8 text-brand mb-3 opacity-60" />
                <p className="text-fg/80 text-sm leading-relaxed mb-4">{review.text}</p>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-sm text-fg">{review.name}</span>
                    <span className="text-xs text-fg/50 ml-2">{review.service}</span>
                  </div>
                  <span className="text-xs bg-fg/5 text-fg/50 px-2 py-1 rounded-full">{review.source}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
