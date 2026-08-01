import type { Metadata } from "next";
import { PageHeader } from "@/components/shared";
import { Projects, CTA } from "@/sections";
import { businessConfig } from "@/config/business";

const { serviceAreas, identity } = businessConfig;

export const metadata: Metadata = {
  title: "Recent Projects",
  description: `Recent plumbing, heating and bathroom work completed by ${identity.name} across ${serviceAreas.primaryRegion}. Before and after photos of real jobs.`,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div id="content">
      <PageHeader
        crumb="Recent projects"
        title="Real jobs, real results"
        intro={`A selection of recent work across ${serviceAreas.primaryRegion}. Drag the slider on the before/after shots to see the difference.`}
      />
      <Projects />
      <CTA />
    </div>
  );
}
