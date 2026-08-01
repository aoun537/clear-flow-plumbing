"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Droplets, Wrench, CheckCircle, Award } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion';

const certs = [
  { name: 'Gas Safe Register', icon: Shield },
  { name: 'WaterSafe', icon: Droplets },
  { name: 'CIPHE', icon: Wrench },
  { name: 'TrustMark', icon: CheckCircle },
  { name: 'CHAS', icon: Award },
];

export function Certifications() {
  return (
    <section className="py-16 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {certs.map(({ name, icon: Icon }) => (
            <StaggerItem key={name}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-card border border-fg/10 rounded-2xl p-6 flex flex-col items-center gap-3 shadow-soft hover:shadow-lift transition-all cursor-pointer group"
              >
                <Icon className="w-8 h-8 text-fg/40 group-hover:text-brand transition-colors" />
                <span className="text-sm font-semibold text-fg/70 group-hover:text-fg transition-colors text-center">{name}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
