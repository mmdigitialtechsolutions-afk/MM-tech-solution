"use client";

import React from "react";
import { Star } from "lucide-react";
import { CLOUD_AI_PLATFORMS } from "@/lib/constants";

const REVIEW_PLATFORMS = [
  { name: "Clutch", rating: "5.0/5", logo: "/reference-assets/clutch.svg" },
  { name: "Goodfirms", rating: "5.0/5", logo: "/reference-assets/goodfirms.svg" },
  { name: "SelectedFirms", rating: "4.8/5", logo: "/reference-assets/selectedfirms.svg" },
  { name: "DESIGNRUSH", rating: "4.9/5", logo: "/reference-assets/designrush.svg" },
];

export default function TrustSection() {
  return (
    <section className="bg-[#050508] py-20 border-t border-[#12121A] text-white">

      {/* 1. Cloud & AI Platforms */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-24 pt-4">
        <p className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-widest mb-10">
          POWERED BY LEADING CLOUD &amp; AI PLATFORMS
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {CLOUD_AI_PLATFORMS.map((platform, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center bg-[#0C0C12] border border-[#1C1C28] rounded-xl px-5 py-3 hover:border-[#00E5FF]/40 transition-all hover:-translate-y-1 group"
            >
              <img
                src={platform.logo}
                alt={platform.name}
                className="h-8 max-w-[100px] w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                loading="lazy"
              />
              <span className="mt-2 font-mono text-[10px] text-[#8888AA] group-hover:text-white transition-colors">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Reviewer Badges (Clutch, Goodfirms etc) */}
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-xs font-semibold text-[#A1A1AA] uppercase tracking-widest text-center mb-10">
          RECOGNIZED BY LEADING INDUSTRY REVIEWERS
        </p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {REVIEW_PLATFORMS.map((platform, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#1E1E24] bg-[#0E0E12] p-8 flex flex-col justify-between hover:border-[#00E5FF]/40 hover:bg-[#0F0F16] transition-all group"
            >
              <div className="flex justify-start items-center h-12">
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className="h-7 w-auto object-contain filter brightness-110 contrast-125"
                />
              </div>
              <div className="flex items-center justify-between mt-8 border-t border-[#1E1E24] pt-4">
                <div className="flex text-[#F59E0B]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-sm text-[#A1A1AA] group-hover:text-[#00E5FF] transition-colors">{platform.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
