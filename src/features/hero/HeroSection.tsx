"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Heading } from "@/components/shared/Heading";
import { FadeUp } from "@/components/animations/FadeUp";
import { StaggerChildren } from "@/components/animations/StaggerChildren";
import { fadeUp } from "@/lib/animations";
import { HERO_STATS, SITE } from "@/lib/constants";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  { ssr: false }
);

function StatCounter({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  return (
    <motion.div variants={fadeUp} className="text-center">
      <div className="font-[family-name:var(--font-heading)] text-3xl font-bold text-accent lg:text-4xl">
        {value}{suffix}
      </div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
      <HeroScene />

      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-primary" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <FadeUp>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2 text-sm text-accent">
              <Sparkles className="h-4 w-4" />
              {SITE.tagline}
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <Heading as="h1" className="mb-6">
              Transform Your Business with{" "}
              <span className="gradient-text">Intelligent Digital</span>{" "}
              Solutions
            </Heading>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted lg:text-xl">
              Premium software development, AI solutions, and digital consulting
              for enterprises ready to lead the future.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-2 px-8 py-3.5 text-base font-semibold text-primary transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] hover:scale-105"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-base font-medium text-text transition-all duration-300 hover:border-accent/30 hover:bg-accent/5"
              >
                View Our Work
              </Link>
            </div>
          </FadeUp>

          <StaggerChildren className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {HERO_STATS.map((stat) => (
              <StatCounter
                key={stat.label}
                label={stat.label}
                value={stat.value}
                suffix={stat.suffix}
              />
            ))}
          </StaggerChildren>
        </div>
      </Container>
    </section>
  );
}
