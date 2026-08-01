import { Phone, Search, Wrench, ShieldCheck } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/motion';
import { processSteps } from '@/config/content';

/** Map the icon names in content.ts to the actual lucide components. */
const icons = { Phone, Search, Wrench, ShieldCheck } as const;

const steps = processSteps.map((step) => ({
  ...step,
  icon: icons[step.icon as keyof typeof icons] ?? Wrench,
}));

export function Process() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold tracking-tight text-fg">
            Our Process
          </h2>
          <p className="text-lg text-fg/60 mt-4">Simple, transparent, stress-free</p>
        </div>

        <StaggerContainer className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-brand/20" />

          {steps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="relative bg-card border border-fg/10 rounded-2xl p-6 shadow-soft hover:shadow-lift transition-all hover:-translate-y-1 text-center">
                {/* Step Number Background */}
                <span className="absolute top-4 right-4 text-5xl font-extrabold text-fg/5">
                  {step.number}
                </span>

                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-brand/10 flex items-center justify-center mx-auto mb-4 relative z-10">
                  <step.icon className="w-6 h-6 text-brand" />
                </div>

                <h3 className="text-lg font-bold text-fg mb-2">{step.title}</h3>
                <p className="text-sm text-fg/60">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
