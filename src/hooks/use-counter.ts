"use client";

import { useEffect, useRef, useState } from "react";

interface UseCounterOptions {
  duration?: number;
  start?: number;
}

export function useCounter(
  target: number,
  options: UseCounterOptions = {}
): number {
  const { duration = 2000, start = 0 } = options;
  const [count, setCount] = useState(start);
  const ref = useRef<HTMLElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          const startTime = performance.now();

          function tick(now: number) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(start + (target - start) * eased));

            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          }

          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, duration, start]);

  return count;
}

export function useCounterRef() {
  return useRef<HTMLElement>(null);
}
