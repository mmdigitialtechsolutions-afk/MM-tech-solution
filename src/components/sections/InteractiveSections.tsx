"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Globe, Smartphone, Server, Code2, RefreshCw, ArrowUpRight } from "lucide-react";

// Section 1: Engineering Cards (Hover Glow + Floating Icons)
const ENGINEERING_CARDS = [
  {
    category: "WEB & CLOUD",
    title: "Web Apps",
    description: "High-performance web platforms with scalable cloud-native architecture, built for real users.",
    icon: Globe,
    glow: "from-cyan-500/20 via-[#00E5FF]/10 to-transparent",
    accentColor: "#00E5FF"
  },
  {
    category: "IOS & ANDROID",
    title: "Mobile Apps",
    description: "Native and cross-platform mobile experiences with AI features built in from day one.",
    icon: Smartphone,
    glow: "from-purple-500/20 via-indigo-500/10 to-transparent",
    accentColor: "#8B5CF6"
  },
  {
    category: "B2B PLATFORMS",
    title: "Enterprise Mobile",
    description: "Secure, offline-first enterprise mobility solutions that integrate with existing ERP and CRM stacks.",
    icon: Server,
    glow: "from-blue-500/20 via-sky-500/10 to-transparent",
    accentColor: "#3B82F6"
  },
  {
    category: "BESPOKE BUILD",
    title: "Custom Software",
    description: "Fully custom systems built to your process — from internal tooling to mission-critical platforms.",
    icon: Code2,
    glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    accentColor: "#10B981"
  },
  {
    category: "MODERNISATION",
    title: "Digital Transformation",
    description: "Legacy modernization and cloud migration with a clear roadmap, zero downtime deployments.",
    icon: RefreshCw,
    glow: "from-pink-500/20 via-rose-500/10 to-transparent",
    accentColor: "#EC4899"
  }
];

// Section 2: 3D Horizontal Carousel Cards (Drag to Spin)
const STAT_CARDS = [
  { value: "3,400+", title: "Projects delivered", subtitle: "across 12 industries", glow: "from-[#00E5FF]/30 to-transparent" },
  { value: "400+", title: "AI specialists", subtitle: "Top 1% global talent", glow: "from-[#0066FF]/30 to-transparent" },
  { value: "10+", title: "Years of excellence", subtitle: "shipping at enterprise scale", glow: "from-[#8B5CF6]/30 to-transparent" },
  { value: "40+", title: "Global awards", subtitle: "recognized worldwide", glow: "from-[#EC4899]/30 to-transparent" }
];

// Section 3: Full-Screen Color Stacking Case Studies (Scroll Overlap)
const CASE_STUDIES = [
  {
    id: 1,
    tag: "FINTECH —— ALTERNATIVE INVESTMENTS",
    stat: "2,000+",
    statLabel: "INVESTOR COMMUNITY",
    title: "crowdinvest",
    desc: "Compliance-first onboarding, deal discovery + data room, secure investing + admin controls",
    badges: ["5+ countries", "99.9% uptime", "Web 3.0 smart-contracts"],
    bg: "bg-[#0A4BB5]", // Deep Blue
    textColor: "text-white",
    image: "/reference-assets/foresite-analytics-dashboard.webp",
    clientLogo: "/reference-assets/dan-logo.webp"
  },
  {
    id: 2,
    tag: "FOOD RETAIL —— MAIR GROUP · UAE",
    stat: "65k+",
    statLabel: "DAILY SHOPPERS",
    title: "MAIR Food Retail Network",
    desc: "The Multi format grocery network hypermarket, supermarket and convenience store built with Abu Dhabi Coop & SPAR UAE.",
    badges: ["150+ stores", "Real-time POS", "Cloud scale"],
    bg: "bg-[#D94F04]", // Bright Orange
    textColor: "text-white",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=2000",
    clientLogo: "/reference-assets/mair.svg"
  },
  {
    id: 3,
    tag: "HEALTHCARE —— LUMEN HEALTH",
    stat: "45%",
    statLabel: "LESS DOC TIME",
    title: "Clinical AI Copilot",
    desc: "Autonomous medical documentation and diagnostic intelligence pipeline for hospital networks.",
    badges: ["HIPAA Compliant", "Sub-second LLM", "EHR Sync"],
    bg: "bg-[#9D174D]", // Rich Crimson Magenta
    textColor: "text-white",
    image: "/reference-assets/enterprise-ai-solution-feature-image.webp",
    clientLogo: "/reference-assets/secured-by-ai.webp"
  }
];

export default function InteractiveSections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStatIdx, setActiveStatIdx] = useState(1);

  return (
    <div id="solutions" className="bg-[#050508] text-white">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: "Engineering, AI-first." (Hover Glow Cards Grid)
         ───────────────────────────────────────────────────────────── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA] block mb-3">
            ENGINEERING
          </span>
          <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6">
            Engineering, <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
              AI-first.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
            From production web apps to enterprise mobile to legacy modernization. Every engagement opens with an eval harness, not a slide deck.
          </p>
        </div>

        {/* 5 Cards Row */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {ENGINEERING_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative rounded-2xl border border-[#1E1E24] bg-[#0A0A0E] p-6 flex flex-col justify-between overflow-hidden shadow-xl"
              >
                {/* Glow Overlay on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-t ${card.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div>
                  <div className="mb-6 p-3 rounded-xl bg-[#12121A] w-fit border border-[#1E1E28]">
                    <Icon className="h-6 w-6" style={{ color: card.accentColor }} />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#9999BB] uppercase tracking-wider block mb-2">
                    {card.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00E5FF] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#9999BB] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 flex justify-end">
                  <ArrowUpRight className="h-4 w-4 text-[#9999BB] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: "A decade of Delivery Excellence." (3D Interactive Carousel)
         ───────────────────────────────────────────────────────────── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#A1A1AA] block mb-3">
              BY THE NUMBERS
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
              A decade of <br />
              <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                Delivery Excellence.
              </span>
            </h2>
          </div>
          <div className="mt-6 md:mt-0 text-right">
            <p className="text-sm text-[#A1A1AA] max-w-md mb-4">
              Ten chapters from inside MM digital solution tech — engineered by 1,200+ specialists across six continents.
            </p>
            <span className="text-xs font-mono text-[#00E5FF] uppercase tracking-widest flex items-center justify-end gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00E5FF] animate-ping" /> • DRAG TO SPIN
            </span>
          </div>
        </div>

        {/* Horizontal Drag Carousel */}
        <motion.div
          drag="x"
          dragConstraints={{ left: -600, right: 0 }}
          className="flex gap-8 cursor-grab active:cursor-grabbing py-6 select-none"
        >
          {STAT_CARDS.map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03 }}
              className="min-w-[320px] sm:min-w-[380px] h-[360px] rounded-3xl border border-[#1E1E28] bg-[#0E0E14] p-10 flex flex-col justify-between relative overflow-hidden shadow-2xl shrink-0"
            >
              {/* Bottom Glow */}
              <div className={`absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t ${stat.glow} opacity-60 pointer-events-none`} />

              <div>
                <h3 className="text-6xl sm:text-7xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </h3>
              </div>

              <div className="relative z-10">
                <h4 className="text-xl font-bold text-white mb-1">{stat.title}</h4>
                <p className="text-sm text-[#9999BB]">{stat.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: Full-Screen Color Stacking Case Studies
         ───────────────────────────────────────────────────────────── */}
      <section className="relative">
        {CASE_STUDIES.map((study, index) => (
          <div
            key={study.id}
            className={`sticky top-0 min-h-screen ${study.bg} ${study.textColor} flex items-center justify-center p-8 sm:p-16 transition-all duration-700 shadow-2xl border-t border-white/10`}
            style={{ zIndex: index + 1 }}
          >
            <div className="max-w-6xl mx-auto grid gap-12 lg:grid-cols-12 items-center w-full">
              
              {/* Left Case Study Specs */}
              <div className="lg:col-span-7 flex flex-col items-start">
                <span className="text-xs font-mono font-bold tracking-widest uppercase opacity-80 mb-6">
                  {study.tag}
                </span>

                <div className="flex items-baseline gap-4 mb-4">
                  <h3 className="text-6xl sm:text-8xl font-black tracking-tight leading-none">
                    {study.stat}
                  </h3>
                  <span className="text-sm font-mono font-bold tracking-wider opacity-90 uppercase">
                    {study.statLabel}
                  </span>
                </div>

                <h4 className="text-2xl sm:text-3xl font-bold mb-6">{study.title}</h4>

                <p className="text-base sm:text-lg leading-relaxed opacity-90 max-w-xl mb-8">
                  {study.desc}
                </p>

                {/* Pill Badges */}
                <div className="flex flex-wrap gap-3 mb-10">
                  {study.badges.map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="rounded-full bg-white/15 backdrop-blur-md px-4 py-2 text-xs font-semibold border border-white/20"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <button className="rounded-full bg-white text-black px-8 py-4 text-sm font-bold flex items-center gap-2 hover:bg-slate-100 transition-all hover:scale-105 shadow-xl">
                  Read full case study <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              {/* Right Graphic Preview Box */}
              <div className="lg:col-span-5 flex justify-center w-full">
                <div className="w-full h-80 sm:h-96 rounded-3xl bg-white/5 backdrop-blur-md border border-white/15 p-2 flex items-center justify-center relative overflow-hidden shadow-2xl group/img">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover rounded-2xl group-hover/img:scale-105 transition-transform duration-500 shadow-lg"
                    loading="lazy"
                  />
                  {/* Subtle Client Logo Overlay */}
                  {study.clientLogo && (
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md border border-white/10 px-3.5 py-1.5 rounded-xl flex items-center gap-2">
                      <img src={study.clientLogo} alt="Client Logo" className="h-6 w-auto object-contain filter brightness-110" />
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        ))}
      </section>

    </div>
  );
}
