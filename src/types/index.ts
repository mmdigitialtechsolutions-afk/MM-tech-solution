export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TechStackItem {
  name: string;
  category: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: readonly string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  result: string;
  description: string;
  metrics: { label: string; value: string }[];
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface HeroStat {
  label: string;
  value: number;
  suffix: string;
}
