"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Play,
  Pause,
  Sparkles,
  Cpu,
  Shield,
  Layers,
  CheckCircle,
  Database,
  Terminal,
  Activity,
  Bot
} from "lucide-react";

// Node Connection type for Slide 1
interface TechNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  glow: string;
}

const SLIDE_1_NODES: TechNode[] = [
  { id: "fn", label: "FN", x: 20, y: 15, color: "bg-[#F59E0B]", glow: "shadow-[0_0_20px_#F59E0B]" },
  { id: "rag", label: "RAG", x: 25, y: 55, color: "bg-[#3B82F6]", glow: "shadow-[0_0_20px_#3B82F6]" },
  { id: "db", label: "DB", x: 15, y: 80, color: "bg-white", glow: "shadow-[0_0_20px_rgba(255,255,255,0.7)]" },
  { id: "llm", label: "LLM", x: 50, y: 45, color: "bg-[#06B6D4]", glow: "shadow-[0_0_25px_#06B6D4]" },
  { id: "api", label: "API", x: 75, y: 30, color: "bg-[#10B981]", glow: "shadow-[0_0_20px_#10B981]" },
  { id: "agt", label: "AGT", x: 80, y: 70, color: "bg-[#F97316]", glow: "shadow-[0_0_20px_#F97316]" }
];

// Talent profiles for Slide 2 bubbles
const TALENT_BUBBLES = [
  { initial: "HS", label: "ML Engineer", x: "15%", y: "20%", size: "h-14 w-14", color: "bg-[#3B82F6]/20 border-[#3B82F6]" },
  { initial: "CK", label: "NLP Spec", x: "35%", y: "15%", size: "h-12 w-12", color: "bg-[#06B6D4]/20 border-[#06B6D4]" },
  { initial: "RS", label: "Data Sci", x: "25%", y: "45%", size: "h-16 w-16", color: "bg-[#8B5CF6]/20 border-[#8B5CF6]" },
  { initial: "BD", label: "Agent Arch", x: "65%", y: "25%", size: "h-14 w-14", color: "bg-[#EF4444]/20 border-[#EF4444]" },
  { initial: "AE", label: "Vision Spec", x: "55%", y: "60%", size: "h-12 w-12", color: "bg-[#10B981]/20 border-[#10B981]" },
  { initial: "MS", label: "Ops Eng", x: "75%", y: "50%", size: "h-15 w-15", color: "bg-[#F59E0B]/20 border-[#F59E0B]" },
  { initial: "CK", label: "LLM Fine", x: "85%", y: "20%", size: "h-11 w-11", color: "bg-[#EC4899]/20 border-[#EC4899]" },
  { initial: "TH", label: "Quant ML", x: "40%", y: "75%", size: "h-13 w-13", color: "bg-[#6366F1]/20 border-[#6366F1]" },
  { initial: "YS", label: "Prompt Eng", x: "20%", y: "75%", size: "h-12 w-12", color: "bg-[#14B8A6]/20 border-[#14B8A6]" }
];

export default function SDLC_Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const totalSlides = 2;
  const slideDuration = 6000; // 6s

  // Autoplay Slider logic with story indicator progress
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      const step = 100 / (slideDuration / 100);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setActiveSlide((prevSlide) => (prevSlide + 1) % totalSlides);
            return 0;
          }
          return prev + step;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, activeSlide]);

  const handleSlideChange = (index: number) => {
    setActiveSlide(index);
    setProgress(0);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="relative min-h-[92vh] lg:min-h-screen bg-[#06060A] text-white pt-24 pb-16 overflow-hidden flex flex-col justify-center">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-[#0055FF]/15 via-[#00D4AA]/5 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Story Progress Indicators */}
        <div className="flex items-center gap-4 mb-10 w-full max-w-lg">
          <button
            onClick={togglePlayPause}
            className="flex items-center justify-center h-8 w-8 rounded-full border border-[#27273F] bg-[#0E0E14] hover:bg-[#1C1C2A] text-[#00E5FF] transition-all"
            aria-label={isPlaying ? "Pause Slider" : "Play Slider"}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          </button>
          
          <div className="flex-1 flex gap-2.5">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleSlideChange(idx)}
                className="flex-1 text-left group"
              >
                <span className="block text-[10px] font-mono text-[#71717A] group-hover:text-white transition-colors duration-200">
                  {idx === 0 ? "01 / 02 AI Agentic Cloud" : "02 / 02 Elite AI Talent"}
                </span>
                <div className="h-[3px] bg-[#1E1E2F] rounded-full overflow-hidden mt-1.5 w-full relative">
                  <div
                    className="h-full bg-gradient-to-r from-[#0066FF] to-[#00E5FF] transition-all duration-100 ease-linear"
                    style={{
                      width:
                        activeSlide === idx
                          ? `${progress}%`
                          : activeSlide > idx
                          ? "100%"
                          : "0%"
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Slides Container */}
        <div className="relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeSlide === 0 ? (
              <motion.div
                key="slide-1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="grid gap-12 lg:grid-cols-12 items-center"
              >
                {/* Left: Slide 1 Content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.2)] mb-6">
                    <Sparkles className="h-3.5 w-3.5" /> Introducing MM digital solution tech Agentic AI Cloud
                  </span>
                  
                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6">
                    Transforming <br />
                    <span className="bg-gradient-to-r from-[#00E5FF] to-[#0066FF] bg-clip-text text-transparent">
                      industries
                    </span> <br />
                    With AI-first innovation
                  </h1>

                  <p className="text-base sm:text-xl text-[#A1A1AA] max-w-2xl leading-relaxed mb-8">
                    From intelligent automation to agentic AI systems. We design, build, and scale the future for Fortune 500 enterprises and ambitious challengers alike.
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-wrap items-center gap-4 mb-12">
                    <Link
                      href="#services"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-black hover:bg-[#E4E4E7] hover:scale-105 transition-all shadow-[0_0_25px_rgba(255,255,255,0.4)]"
                    >
                      Explore AI Solutions <ArrowRight className="h-5 w-5" />
                    </Link>
                    <Link
                      href="#contact"
                      className="inline-flex items-center rounded-full border border-[#27272A] bg-[#121216] px-8 py-4 text-base font-bold text-white hover:bg-[#1E1E24] transition-all"
                    >
                      Talk to Experts
                    </Link>
                  </div>

                  {/* Key Stats Row */}
                  <div className="grid grid-cols-4 gap-4 w-full border-t border-[#1E1E24] pt-8 mb-8">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">300+</h3>
                      <p className="text-[10px] sm:text-xs text-[#A1A1AA] uppercase mt-1 tracking-wider">AI DEPLOYMENTS</p>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">100+</h3>
                      <p className="text-[10px] sm:text-xs text-[#A1A1AA] uppercase mt-1 tracking-wider">GLOBAL CLIENTS</p>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">10+</h3>
                      <p className="text-[10px] sm:text-xs text-[#A1A1AA] uppercase mt-1 tracking-wider">INDUSTRIES</p>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white">24/7</h3>
                      <p className="text-[10px] sm:text-xs text-[#A1A1AA] uppercase mt-1 tracking-wider">AI OPERATIONS</p>
                    </div>
                  </div>

                  {/* Micro Certification Badges */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-mono text-[#666688]">
                    <span>ISO 27001 Certified</span>
                    <span>•</span>
                    <span>SOC 2 Type II Compliant</span>
                    <span>•</span>
                    <span>Gartner Cool Vendor</span>
                    <span>•</span>
                    <span>Clutch 4.9/5</span>
                    <span>•</span>
                    <span>HIPAA Ready</span>
                    <span>•</span>
                    <span>GDPR Compliant</span>
                  </div>
                </div>

                {/* Right: Slide 1 Interactive Connection Node SVG */}
                <div className="lg:col-span-5 relative flex justify-center items-center h-[400px] w-full bg-[#08080E]/60 border border-[#161625] rounded-3xl p-6 overflow-hidden shadow-2xl">
                  {/* Background node particle blur */}
                  <div className="absolute inset-0 bg-[#00E5FF]/5 rounded-3xl filter blur-3xl pointer-events-none" />
                  
                  {/* Connection paths SVG */}
                  <svg className="absolute inset-0 h-full w-full pointer-events-none z-0 opacity-40">
                    <line x1="20%" y1="15%" x2="50%" y2="45%" stroke="#00E5FF" strokeWidth="2" strokeDasharray="6,4" className="animate-[dash_20s_linear_infinite]" />
                    <line x1="25%" y1="55%" x2="50%" y2="45%" stroke="#00E5FF" strokeWidth="2" />
                    <line x1="15%" y1="80%" x2="50%" y2="45%" stroke="#00E5FF" strokeWidth="2" />
                    <line x1="50%" y1="45%" x2="75%" y2="30%" stroke="#00E5FF" strokeWidth="2.5" />
                    <line x1="75%" y1="30%" x2="80%" y2="70%" stroke="#00E5FF" strokeWidth="2" strokeDasharray="4,4" />
                  </svg>

                  {/* Nodes wrapper */}
                  <div className="relative w-full h-full z-10">
                    {SLIDE_1_NODES.map((node) => (
                      <motion.div
                        key={node.id}
                        animate={{
                          y: [0, -10, 0],
                          x: [0, 8, 0]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 4 + Math.random() * 2,
                          ease: "easeInOut",
                          delay: Math.random() * 2
                        }}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                      >
                        <div className={`h-12 w-12 rounded-full ${node.color} ${node.glow} flex items-center justify-center border-2 border-slate-900 font-bold font-sans text-xs text-slate-950 transition-transform duration-300 group-hover:scale-115`}>
                          {node.label}
                        </div>
                        <span className="mt-1 text-[9px] font-mono text-[#8888AA] group-hover:text-white transition-colors">{node.id.toUpperCase()}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="slide-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="grid gap-12 lg:grid-cols-12 items-center"
              >
                {/* Left: Slide 2 Content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left">
                  <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3.5 py-1.5 text-xs font-semibold text-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.2)]">
                      <Sparkles className="h-3.5 w-3.5" /> Elite AI Talent, On Demand
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_15px_rgba(0,102,255,0.4)] animate-pulse">
                      Onboarded in 7 days
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6">
                    Hire top-tier AI talent. <br />
                    <span className="text-[#A1A1AA]">Fast-pace your transformation.</span>
                  </h1>

                  <p className="text-base sm:text-xl text-[#A1A1AA] max-w-2xl leading-relaxed mb-8">
                    The top 1% of AI engineers, ML scientists, and agent architects, on your team in days. Pre-vetted, production-grade, and compounding your advantage every week.
                  </p>

                  {/* Buttons */}
                  <div className="flex flex-wrap items-center gap-4 mb-12">
                    <Link
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-bold text-black hover:bg-[#E4E4E7] hover:scale-105 transition-all shadow-[0_0_25px_rgba(255,255,255,0.4)]"
                    >
                      Hire AI Talent Now <ArrowRight className="h-5 w-5" />
                    </Link>
                    <Link
                      href="#services"
                      className="inline-flex items-center rounded-full border border-[#27272A] bg-[#121216] px-8 py-4 text-base font-bold text-white hover:bg-[#1E1E24] transition-all"
                    >
                      See Talent Tiers
                    </Link>
                  </div>

                  {/* Key Stats Row */}
                  <div className="grid grid-cols-3 gap-8 w-full border-t border-[#1E1E24] pt-8 mb-8">
                    <div>
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-white">400+</h3>
                      <p className="text-xs text-[#A1A1AA] mt-1">Vetted specialists</p>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-white">Top 3%</h3>
                      <p className="text-xs text-[#A1A1AA] mt-1">Acceptance rate</p>
                    </div>
                    <div>
                      <h3 className="text-2xl sm:text-4xl font-extrabold text-white">30+</h3>
                      <p className="text-xs text-[#A1A1AA] mt-1">Countries</p>
                    </div>
                  </div>

                  {/* Trust badges */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-mono text-[#666688]">
                    <span>★ Stanford · MIT · CMU alumni</span>
                    <span>•</span>
                    <span>Top 1% AI engineers</span>
                    <span>•</span>
                    <span>97% retention rate</span>
                    <span>•</span>
                    <span>Fortune 500 vetted</span>
                    <span>•</span>
                    <span>Background-checked</span>
                    <span>•</span>
                    <span>NDA-protected talent</span>
                  </div>
                </div>

                {/* Right: Slide 2 Vetted Talent Bubble Particles */}
                <div className="lg:col-span-5 relative flex justify-center items-center h-[400px] w-full bg-[#08080E]/60 border border-[#161625] rounded-3xl p-6 overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-[#8B5CF6]/5 rounded-3xl filter blur-3xl pointer-events-none" />
                  
                  {/* Floating Talent Bubbles */}
                  <div className="relative w-full h-full">
                    {TALENT_BUBBLES.map((bubble, idx) => (
                      <motion.div
                        key={idx}
                        animate={{
                          y: [0, -15, 0],
                          x: [0, 10, 0]
                        }}
                        transition={{
                          repeat: Infinity,
                          duration: 5 + idx,
                          ease: "easeInOut",
                          delay: idx * 0.4
                        }}
                        style={{ left: bubble.x, top: bubble.y }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group cursor-pointer"
                      >
                        <div className={`${bubble.size} rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold text-white transition-all duration-300 group-hover:scale-115 group-hover:bg-white group-hover:text-slate-950 ${bubble.color}`}>
                          {bubble.initial}
                        </div>
                        <span className="mt-1 text-[8px] font-mono text-[#666688] group-hover:text-white transition-colors">{bubble.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
      
      {/* Dynamic Keyframes injected for line animation */}
      <style jsx global>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>
    </section>
  );
}
