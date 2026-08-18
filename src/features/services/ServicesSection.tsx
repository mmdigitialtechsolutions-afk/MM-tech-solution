"use client";

import * as Icons from "lucide-react";
import { Section } from "@/components/shared/Section";
import { SectionHeader } from "@/components/shared/Heading";
import { FadeUp } from "@/components/animations/FadeUp";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { fadeUp } from "@/lib/animations";
import { SERVICES } from "@/lib/constants";
import { motion } from "framer-motion";

function ServiceIcon({ name }: { name: string }) {
  const Icon = Icons[name as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
  if (!Icon) return <Icons.Layers className="h-6 w-6" />;
  return <Icon className="h-6 w-6" />;
}

export function ServicesSection() {
  return (
    <Section id="services" className="relative">
      <SectionHeader
        label="Our Services"
        title="Everything You Need to Transform Digitally"
        subtitle="From AI-powered solutions to enterprise software — we deliver end-to-end digital excellence."
      />

      <StaggerChildren className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SERVICES.map((service) => (
          <motion.div
            key={service.id}
            variants={fadeUp}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-accent/20 hover:bg-accent/5 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] hover:-translate-y-1"
          >
            <div
              className={`mb-4 inline-flex rounded-xl bg-gradient-to-br ${service.gradient} p-3 text-white shadow-lg`}
            >
              <ServiceIcon name={service.icon} />
            </div>
            <h3 className="mb-2 font-[family-name:var(--font-heading)] text-lg font-semibold">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              {service.description}
            </p>
          </motion.div>
        ))}
      </StaggerChildren>
    </Section>
  );
}
