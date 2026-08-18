import { ANIMATION } from "./constants";

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: ANIMATION.duration.normal, ease: ANIMATION.ease.default },
  },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: ANIMATION.duration.normal, ease: ANIMATION.ease.default },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: ANIMATION.duration.normal, ease: ANIMATION.ease.default },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: ANIMATION.duration.normal, ease: ANIMATION.ease.default },
  },
};

export const blurReveal = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: ANIMATION.duration.slow, ease: ANIMATION.ease.smooth },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: ANIMATION.stagger,
      delayChildren: 0.1,
    },
  },
};

export const viewportConfig = {
  once: true,
  margin: "-100px" as const,
  amount: 0.2 as const,
};
