"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FOUNDER } from "@/lib/constants";
import {
  Linkedin,
  Github,
  Globe,
  Mail,
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Code2,
  Cpu,
  Terminal,
} from "lucide-react";

export default function FounderSection() {
  return (
    <section id="founder" className="py-24 relative overflow-hidden bg-[#06060A] border-t border-white/5 text-white">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF] text-xs font-semibold uppercase tracking-wider mb-4 shadow-[0_0_15px_rgba(0,229,255,0.15)]"
          >
            <Sparkles className="w-3.5 h-3.5" /> Leadership & Vision
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            Meet the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#FF007A]">
              Founder & CEO
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-gray-400 leading-relaxed"
          >
            Architecting next-generation AI pipelines, enterprise cloud ecosystems, and full-stack software from Tamil Nadu to the global stage.
          </motion.p>
        </div>

        {/* Founder Card Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#12121E] via-[#0E0E18] to-[#0A0A10] border border-white/10 p-8 sm:p-12 shadow-[0_20px_80px_rgba(0,0,0,0.7)] overflow-hidden"
        >
          {/* Subtle Border Glow Highlight */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-pink-500/10 via-purple-600/10 to-transparent blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left: Founder Portrait Card */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group w-full max-w-[340px]">
                {/* Neon Ring Aura */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#00E5FF] via-[#7C3AED] to-[#FF007A] rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition duration-500 group-hover:blur-lg" />
                
                {/* Image Container */}
                <div className="relative rounded-3xl overflow-hidden bg-[#0A0A12] border border-white/20 aspect-[3/4] shadow-2xl">
                  <img
                    src={FOUNDER.image}
                    alt={FOUNDER.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Gradient Overlay bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060A] via-transparent to-transparent opacity-75" />

                  {/* Verified Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[11px] font-medium text-white shadow-lg">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#00E5FF]" />
                    <span>Verified Founder</span>
                  </div>

                  {/* Bottom Image Info */}
                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <h3 className="text-2xl font-black text-white tracking-wide drop-shadow-md">
                      {FOUNDER.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#00E5FF] uppercase tracking-wider">
                      {FOUNDER.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status Indicator */}
              <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-gray-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Available for Strategic Consultations</span>
              </div>
            </div>

            {/* Right: Founder Bio, Vision, Stats & Socials */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left">
              
              <div>
                <div className="inline-block px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono font-medium mb-3">
                  FOUNDER PROFILE
                </div>
                
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight mb-2">
                  Building Scalable Software with <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E5FF] to-[#7C3AED]">
                    Speed, Precision & AI.
                  </span>
                </h3>
                
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                  {FOUNDER.bio}
                </p>

                {/* Quote Box */}
                <div className="p-4 rounded-2xl bg-white/[0.03] border-l-4 border-[#00E5FF] border-y border-r border-white/5 my-4">
                  <p className="italic text-gray-200 text-sm sm:text-base font-medium">
                    {FOUNDER.quote}
                  </p>
                </div>
              </div>

              {/* Core Competencies Tags */}
              <div>
                <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2.5">
                  Core Architectural Domains
                </p>
                <div className="flex flex-wrap gap-2">
                  {FOUNDER.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-[#181828] border border-white/10 text-xs font-medium text-gray-200 hover:border-[#00E5FF]/40 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats Highlights Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {FOUNDER.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/5 text-center"
                  >
                    <h4 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                      {stat.value}
                    </h4>
                    <p className="text-[10px] sm:text-xs text-gray-400 uppercase font-mono mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Direct Connect & Socials (Icon Only) */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3.5">
                  Direct Connect &amp; Channels
                </p>
                
                <div className="flex flex-wrap items-center gap-3">
                  {/* LinkedIn */}
                  <a
                    href={FOUNDER.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn Profile"
                    className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0077B5]/15 border border-[#0077B5]/40 text-[#38B6FF] hover:bg-[#0077B5] hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(0,119,181,0.2)] hover:shadow-[0_0_20px_rgba(0,119,181,0.6)]"
                  >
                    <Linkedin className="w-5 h-5" />
                    {/* Floating Tooltip */}
                    <span className="absolute -top-8 px-2 py-0.5 rounded-md bg-black/90 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap shadow-lg">
                      LinkedIn
                    </span>
                  </a>

                  {/* GitHub */}
                  <a
                    href={FOUNDER.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    title="GitHub Profile"
                    className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-white/[0.06] border border-white/20 text-white hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                  >
                    <Github className="w-5 h-5" />
                    {/* Floating Tooltip */}
                    <span className="absolute -top-8 px-2 py-0.5 rounded-md bg-black/90 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap shadow-lg">
                      GitHub
                    </span>
                  </a>

                  {/* Portfolio Website */}
                  <a
                    href={FOUNDER.social.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Personal Portfolio"
                    title="Personal Portfolio"
                    className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#7C3AED]/15 border border-[#7C3AED]/40 text-[#A78BFA] hover:bg-[#7C3AED] hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(124,58,237,0.2)] hover:shadow-[0_0_20px_rgba(124,58,237,0.6)]"
                  >
                    <Globe className="w-5 h-5" />
                    {/* Floating Tooltip */}
                    <span className="absolute -top-8 px-2 py-0.5 rounded-md bg-black/90 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap shadow-lg">
                      Portfolio
                    </span>
                  </a>

                  {/* WhatsApp */}
                  <a
                    href={FOUNDER.social.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat on WhatsApp"
                    title="WhatsApp"
                    className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-600 hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {/* Floating Tooltip */}
                    <span className="absolute -top-8 px-2 py-0.5 rounded-md bg-black/90 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap shadow-lg">
                      WhatsApp
                    </span>
                  </a>

                  {/* Email */}
                  <a
                    href={FOUNDER.social.email}
                    aria-label="Send Email"
                    title="Email"
                    className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-300 hover:bg-rose-600 hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(244,63,94,0.2)] hover:shadow-[0_0_20px_rgba(244,63,94,0.6)]"
                  >
                    <Mail className="w-5 h-5" />
                    {/* Floating Tooltip */}
                    <span className="absolute -top-8 px-2 py-0.5 rounded-md bg-black/90 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap shadow-lg">
                      Email
                    </span>
                  </a>

                  {/* Phone */}
                  <a
                    href={FOUNDER.social.phone}
                    aria-label="Call Directly"
                    title="Call"
                    className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-300 hover:bg-amber-600 hover:text-white hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_20px_rgba(245,158,11,0.6)]"
                  >
                    <Phone className="w-5 h-5" />
                    {/* Floating Tooltip */}
                    <span className="absolute -top-8 px-2 py-0.5 rounded-md bg-black/90 text-[10px] font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 whitespace-nowrap shadow-lg">
                      Call
                    </span>
                  </a>
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
