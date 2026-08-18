"use client";

import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import SDLC_Hero from "@/components/sections/SDLC_Hero";
import TrustSection from "@/components/sections/TrustSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import FounderSection from "@/components/sections/FounderSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import InteractiveSections from "@/components/sections/InteractiveSections";
import FloatingChat from "@/components/ui/FloatingChat";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#050508] text-[#F0F0FF] selection:bg-[#00E5FF]/30 selection:text-white overflow-x-hidden font-sans">
      {/* Sticky Top Navbar */}
      <Navbar />

      {/* Main Hero Section */}
      <SDLC_Hero />

      {/* Cloud & AI Platforms / Reviewers Section */}
      <TrustSection />

      {/* Services Section */}
      <ServicesSection />

      {/* About / Process Section */}
      <ProcessSection />

      {/* Founder & CEO Leadership Section */}
      <FounderSection />

      {/* Portfolio / Projects Section */}
      <PortfolioSection />

      {/* Interactive Animations: Engineering Glow Grid, 3D Drag Carousel & Stacking Case Studies */}
      <InteractiveSections />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <FAQSection />

      {/* Contact Form */}
      <ContactSection />

      {/* 3D Animated Floating Chatbot (Mini) */}
      <FloatingChat />

      {/* Footer */}
      <Footer />
    </div>
  );
}