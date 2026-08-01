"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Building2, AlertTriangle, Flame, ChevronDown, Wrench,
  Droplets, Toilet, Bath, ClipboardList, Store, Utensils, Thermometer,
  Ban, Shield, Zap, Grid, Phone, Waves
} from 'lucide-react';
import { serviceDetails } from '@/config/content';
import { businessConfig } from '@/config/business';

const { contact } = businessConfig;

const iconMap: Record<string, React.ElementType> = {
  Home, Building2, AlertTriangle, Flame, Wrench,
  Droplets, Toilet, Bath, Waves, ClipboardList, Store, Utensils, Thermometer,
  Ban, Shield, Zap, Grid, Phone,
};

export function ServiceDetails() {
  const [openId, setOpenId] = useState<string | null>('emergency');

  return (
    <section id="service-details" className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight text-fg">
            Service Details
          </h2>
          <p className="text-lg text-fg/60 mt-4">Click to explore our full range of services</p>
        </div>

        <div className="space-y-4">
          {serviceDetails.map((service) => {
            const isOpen = openId === service.id;
            const MainIcon = iconMap[service.icon] || Home;

            return (
              <div
                key={service.id}
                className={`bg-card rounded-2xl shadow-soft overflow-hidden transition-all ${
                  service.isEmergency ? 'border-l-4 border-l-emergency' : 'border border-fg/10'
                }`}
              >
                {/* Emergency Banner */}
                {service.isEmergency && (
                  <a
                    href={contact.phone.href}
                    className="bg-emergency text-white px-6 py-3 flex items-center gap-2 hover:brightness-110 transition"
                  >
                    <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                    <span className="text-sm font-semibold">
                      Emergency line: {contact.phone.display} — call now
                    </span>
                  </a>
                )}

                {/* Header */}
                <button
                  onClick={() => setOpenId(isOpen ? null : service.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <MainIcon className={`w-8 h-8 ${service.isEmergency ? 'text-emergency' : 'text-brand'}`} />
                    <div>
                      <h3 className="text-lg font-bold text-fg">{service.title}</h3>
                      <p className="text-sm text-fg/60">{service.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-fg/40 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Expanded Content */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-4 border-t border-fg/10">
                          {service.subservices.map((sub) => {
                            const SubIcon = iconMap[sub.icon] || Wrench;
                            return (
                              <div
                                key={sub.name}
                                className="flex items-center gap-3 bg-fg/5 rounded-xl p-4 hover:bg-brand/5 transition-colors"
                              >
                                <SubIcon className="w-5 h-5 text-brand flex-shrink-0" />
                                <span className="text-sm font-medium text-fg/80">{sub.name}</span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Guarantee box for emergency */}
                        {service.isEmergency && (
                          <div className="mt-4 bg-emergency/5 border border-emergency/20 rounded-xl p-4 text-center">
                            <p className="text-sm font-semibold text-emergency">
                              We arrive in 30 minutes or less — guaranteed. If we're late, your call-out is free.
                            </p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
