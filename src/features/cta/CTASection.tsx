"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/shared/Section";
import { Heading } from "@/components/shared/Heading";
import { FadeUp } from "@/components/animations/FadeUp";

export function CTASection() {
  return (
    <Section id="cta" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-accent/5 via-accent-2/5 to-accent/5" />
      <div className="relative mx-auto max-w-4xl rounded-3xl border border-border bg-card p-12 text-center lg:p-16">
        <FadeUp>
          <Heading as="h2" className="mb-4">
            Ready to Transform Your{" "}
            <span className="gradient-text">Digital Future</span>?
          </Heading>
        </FadeUp>
        <FadeUp delay={0.1}>
          <p className="mx-auto mb-8 max-w-xl text-lg text-muted">
            Let&apos;s build something extraordinary together. Schedule a free
            consultation with our experts today.
          </p>
        </FadeUp>
        <FadeUp delay={0.2}>
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-8 py-4 text-base font-semibold text-primary transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:scale-105"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>
      </div>
    </Section>
  );
}
