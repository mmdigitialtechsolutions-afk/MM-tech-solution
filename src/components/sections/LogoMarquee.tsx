import React from 'react';
import { TRUSTED_TECHNOLOGIES_WITH_LOGOS } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function LogoMarquee() {
  return (
    <section className="relative overflow-hidden py-12 bg-[#000000] border-y border-[#12121A]">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <span className="text-xs font-mono uppercase tracking-widest text-[#00E5FF] tracking-[0.2em]">
          TRUSTED & POWERED BY ENTERPRISE STACK
        </span>
      </div>
      <div className="relative w-full overflow-hidden select-none">
        <div className="flex w-max animate-marquee gap-16 text-lg font-mono font-semibold text-[#9999BB]">
          {Array.from({ length: 4 }).map((_, repeatIdx) => (
            <div key={repeatIdx} className="flex gap-16 items-center shrink-0">
              {TRUSTED_TECHNOLOGIES_WITH_LOGOS.map((tech) => (
                <span
                  key={tech.name + '-' + repeatIdx}
                  className="flex items-center gap-3 transition-colors hover:text-[#00E5FF] bg-[#0A0A0F] border border-[#161622] rounded-full px-5 py-2"
                >
                  <img
                    src={tech.logo}
                    alt={tech.name}
                    className="h-5 w-auto object-contain filter brightness-110"
                    loading="lazy"
                  />
                  <span className="text-sm font-sans tracking-wide text-[#CCCCCC]">{tech.name}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
