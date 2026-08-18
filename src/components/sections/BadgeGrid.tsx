import React from 'react';
import { FEATURES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';

// Map Lucide icons dynamically for feature icons
const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Laptop':
      return <Icons.Laptop className="h-7 w-7 text-[#6C63FF]" />;
    case 'Globe':
      return <Icons.Globe className="h-7 w-7 text-[#00D4AA]" />;
    case 'Layout':
      return <Icons.Layout className="h-7 w-7 text-[#6C63FF]" />;
    case 'Zap':
      return <Icons.Zap className="h-7 w-7 text-[#00D4AA]" />;
    case 'Bot':
      return <Icons.Bot className="h-7 w-7 text-[#6C63FF]" />;
    case 'Brain':
      return <Icons.Brain className="h-7 w-7 text-[#00D4AA]" />;
    default:
      return <Icons.Circle className="h-7 w-7 text-[#6C63FF]" />;
  }
};

export default function BadgeGrid() {
  return (
    <section className="bg-[#050508] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 rounded-xl bg-[#111118] p-4 border border-[#1B1B2A]"
            >
              <div className="mt-1 text-[#00D4AA]">{getIcon(feature.icon)}</div>
              <div>
                <h4 className="font-medium text-[#F0F0FF]">{feature.title}</h4>
                <p className="text-sm text-[#9999BB]">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
