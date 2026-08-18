import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HERO_STATS, SITE } from '@/lib/constants';
import { cn } from '@/lib/utils';
import CodeTypewriter from '@/components/ui/CodeTypewriter';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* CSS grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 grid gap-12 lg:grid-cols-12 items-center">
        {/* Left Column: Hero Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#6C63FF]/30 bg-[#6C63FF]/10 px-4 py-1.5 text-xs font-semibold text-[#00D4AA] tracking-wider uppercase">
            🚀 AI-Powered Tech Solutions
          </span>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-[#F0F0FF]">
            We Build. <br />
            We Automate. <br />
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00D4AA] bg-clip-text text-transparent">
              We Deliver.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-[#9999BB] leading-relaxed">
            From student projects to enterprise AI systems — MM Digital Solutions turns ideas into live products. Faster, cheaper, and ready for deployment.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="animate-pulse-glow rounded-lg bg-gradient-to-r from-[#6C63FF] to-[#00D4AA] px-8 py-3.5 text-sm font-semibold text-[#050508] shadow-[0_0_20px_rgba(108,99,255,0.4)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,170,0.6)] hover:scale-105"
            >
              Start Your Project
            </Link>
            <Link
              href="#projects"
              className="rounded-lg border border-[#1B1B2A] bg-[#111118]/40 px-8 py-3.5 text-sm font-semibold text-[#F0F0FF] hover:bg-[#111118] transition-all duration-300"
            >
              View Our Work
            </Link>
          </div>

          {/* Stats Row */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 w-full border-t border-[#1B1B2A]/60 pt-8">
            {HERO_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-extrabold text-[#F0F0FF]">
                  {stat.value}
                  <span className="text-[#00D4AA]">{stat.suffix}</span>
                </span>
                <span className="text-xs text-[#9999BB] uppercase tracking-wider mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Code Snippet Typewriter */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className="lg:col-span-5 flex justify-center w-full"
        >
          <CodeTypewriter />
        </motion.div>
      </div>
    </section>
  );
}
