"use client";

import { useLenis } from "@/hooks/use-lenis";
import { ScrollProgress } from "@/components/shared/ScrollProgress";

export function Providers({ children }: { children: React.ReactNode }) {
  useLenis();

  return (
    <>
      <ScrollProgress />
      {children}
    </>
  );
}
