"use client";

import { Section } from "@/components/shared/Section";
import { TRUSTED_COMPANIES } from "@/lib/constants";
import { FadeUp } from "@/components/animations/FadeUp";

export function TrustedCompaniesSection() {
  return (
    <Section className="border-y border-border py-12">
      <FadeUp>
        <p className="mb-8 text-center text-sm font-medium uppercase tracking-widest text-muted">
          Trusted by Industry Leaders
        </p>
      </FadeUp>
      <FadeUp delay={0.1}>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {TRUSTED_COMPANIES.map((company) => (
            <span
              key={company}
              className="font-[family-name:var(--font-heading)] text-lg font-semibold text-muted/40 transition-colors duration-300 hover:text-muted/70 lg:text-xl"
            >
              {company}
            </span>
          ))}
        </div>
      </FadeUp>
    </Section>
  );
}
