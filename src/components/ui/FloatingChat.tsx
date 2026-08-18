"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X, RotateCcw, Copy, Check, ChevronDown, Sparkles, MessageSquare } from "lucide-react";

/* ── 3D Animated Cartoon Demon Avatar ─────────────────────────────────── */
function Animated3DDemon({ size = 38, isHovered = false }: { size?: number; isHovered?: boolean }) {
  return (
    <motion.div
      className="relative flex items-center justify-center select-none"
      style={{ width: size, height: size }}
      animate={{
        y: [0, -4, 0],
        rotate: isHovered ? [0, -8, 8, -4, 0] : [0, 1.5, -1.5, 0],
      }}
      transition={{
        y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: isHovered ? 0.5 : 4, repeat: isHovered ? 1 : Infinity, ease: "easeInOut" },
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible drop-shadow-[0_8px_16px_rgba(236,72,153,0.4)]"
      >
        <defs>
          {/* 3D Body Radial Gradient */}
          <radialGradient id="demonBody3D" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FF6090" />
            <stop offset="40%" stopColor="#FF1361" />
            <stop offset="75%" stopColor="#C0004C" />
            <stop offset="100%" stopColor="#5A0028" />
          </radialGradient>

          {/* 3D Left Horn Gradient */}
          <linearGradient id="hornLeft3D" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="30%" stopColor="#FF9F1C" />
            <stop offset="70%" stopColor="#E63946" />
            <stop offset="100%" stopColor="#670018" />
          </linearGradient>

          {/* 3D Right Horn Gradient */}
          <linearGradient id="hornRight3D" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD166" />
            <stop offset="30%" stopColor="#FF9F1C" />
            <stop offset="70%" stopColor="#E63946" />
            <stop offset="100%" stopColor="#670018" />
          </linearGradient>

          {/* Eye Glow Radial Gradient */}
          <radialGradient id="eyeGlow" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#00FFFF" />
            <stop offset="60%" stopColor="#0080FF" />
            <stop offset="100%" stopColor="#050520" />
          </radialGradient>

          {/* 3D Cheek Highlight */}
          <radialGradient id="cheekGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFB3C6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF1361" stopOpacity="0" />
          </radialGradient>

          {/* Top Gloss Highlight */}
          <linearGradient id="topGloss" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Floating Aura Halo Glow */}
        <circle cx="50" cy="54" r="42" fill="#FF1361" opacity="0.22" filter="blur(6px)" />

        {/* ── Left 3D Horn ── */}
        <motion.path
          d="M 28 32 C 20 18, 10 8, 14 2 C 22 4, 30 16, 36 26 Z"
          fill="url(#hornLeft3D)"
          stroke="#400018"
          strokeWidth="1.5"
          strokeLinejoin="round"
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Left Horn Gloss */}
        <path d="M 18 10 C 20 6, 24 10, 28 20" stroke="#FFF3B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

        {/* ── Right 3D Horn ── */}
        <motion.path
          d="M 72 32 C 80 18, 90 8, 86 2 C 78 4, 70 16, 64 26 Z"
          fill="url(#hornRight3D)"
          stroke="#400018"
          strokeWidth="1.5"
          strokeLinejoin="round"
          animate={{ rotate: [2, -2, 2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Right Horn Gloss */}
        <path d="M 82 10 C 80 6, 76 10, 72 20" stroke="#FFF3B0" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />

        {/* ── Main 3D Sphere Head ── */}
        <ellipse cx="50" cy="56" rx="38" ry="36" fill="url(#demonBody3D)" stroke="#380016" strokeWidth="2" />

        {/* 3D Top Dome Gloss Reflection */}
        <ellipse cx="48" cy="34" rx="24" ry="12" fill="url(#topGloss)" />

        {/* Left Cute Ear / Wing */}
        <ellipse cx="14" cy="56" rx="6" ry="9" fill="#C0004C" opacity="0.8" />
        <ellipse cx="14" cy="56" rx="3" ry="5" fill="#FF8FA3" opacity="0.7" />

        {/* Right Cute Ear / Wing */}
        <ellipse cx="86" cy="56" rx="6" ry="9" fill="#C0004C" opacity="0.8" />
        <ellipse cx="86" cy="56" rx="3" ry="5" fill="#FF8FA3" opacity="0.7" />

        {/* ── Animated Eyes ── */}
        {/* Left Eye */}
        <g>
          {/* Sclera / Background */}
          <ellipse cx="36" cy="52" rx="10" ry="12" fill="#0A0A18" />
          <ellipse cx="36" cy="52" rx="9" ry="11" fill="url(#eyeGlow)" />
          {/* Pupil */}
          <ellipse cx="37" cy="53" rx="5" ry="6.5" fill="#04040A" />
          {/* Specular Sparkle Highlights */}
          <circle cx="34" cy="48" r="2.8" fill="#FFFFFF" />
          <circle cx="39" cy="55" r="1.2" fill="#FFFFFF" opacity="0.9" />
          {/* Fierce / Cute Eyelid Slanted Brow */}
          <path d="M 24 43 Q 36 38 47 47" stroke="#3D0014" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>

        {/* Right Eye */}
        <g>
          {/* Sclera / Background */}
          <ellipse cx="64" cy="52" rx="10" ry="12" fill="#0A0A18" />
          <ellipse cx="64" cy="52" rx="9" ry="11" fill="url(#eyeGlow)" />
          {/* Pupil */}
          <ellipse cx="63" cy="53" rx="5" ry="6.5" fill="#04040A" />
          {/* Specular Sparkle Highlights */}
          <circle cx="61" cy="48" r="2.8" fill="#FFFFFF" />
          <circle cx="66" cy="55" r="1.2" fill="#FFFFFF" opacity="0.9" />
          {/* Fierce / Cute Eyelid Slanted Brow */}
          <path d="M 76 43 Q 64 38 53 47" stroke="#3D0014" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>

        {/* Blushing Cheeks */}
        <circle cx="25" cy="64" r="7" fill="url(#cheekGlow)" />
        <circle cx="75" cy="64" r="7" fill="url(#cheekGlow)" />

        {/* Little Cute Nose */}
        <path d="M 48 60 Q 50 63 52 60" stroke="#7A002C" strokeWidth="2.5" strokeLinecap="round" fill="none" />

        {/* ── Mischievous 3D Grinning Mouth ── */}
        <path
          d="M 33 68 Q 50 84 67 68 Q 50 72 33 68 Z"
          fill="#300010"
          stroke="#200008"
          strokeWidth="1.5"
        />

        {/* 3D Cute Little Monster Fangs */}
        {/* Left Fang */}
        <polygon points="38,69 41,76 44,69" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />
        {/* Right Fang */}
        <polygon points="56,69 59,76 62,69" fill="#FFFFFF" stroke="#D1D5DB" strokeWidth="0.5" />

        {/* Little pink tongue */}
        <ellipse cx="50" cy="74" rx="5" ry="3" fill="#FF4D6D" />
      </svg>
    </motion.div>
  );
}

/* ── Knowledge base for Mini ────────────────────────────────────────── */
const MINI_KNOWLEDGE: { keywords: string[]; reply: string }[] = [
  {
    keywords: ["hello", "hi", "hey", "hlo", "hai", "vanakkam", "daemon", "demon", "mini"],
    reply: "Mwahaha! 🔥 Just kidding! 😄 I'm **Mini**, your friendly 3D AI companion from **MM digital solution tech**.\n\nReady to build awesome software or explore our AI solutions? How can I help you today?",
  },
  {
    keywords: ["founder", "ceo", "ashok", "owner", "who made", "who built", "creator", "leadership", "portfolio"],
    reply: "Our Founder & CEO is **Ashok**! 🚀\n\nHe leads **MM digital solution tech**, architecting high-performance web platforms, enterprise AI solutions, and scalable cloud systems.\n\n• 🌐 [Personal Portfolio](https://ak-portfolio-iota.vercel.app/)\n• 💼 [LinkedIn Profile](https://www.linkedin.com/in/ashokkumar-k-a78625402/)\n• 💻 [GitHub Profile](https://github.com/mmdigitialtechsolutions-afk)\n• ✉️ **mmdigitialtechsolutions@gmail.com**\n• 📞 **+91 9342066892**\n• 🌟 Scroll to the **Founder Section** on the homepage to view his full showcase!",
  },
  {
    keywords: ["services", "offer", "what do you do", "capabilities"],
    reply: "Here is what we specialize in:\n\n• 🌐 **Enterprise Software & Web Platforms**\n• 🤖 **Autonomous AI Agents & Intelligent Automation**\n• 📱 **B2B Mobile & Cloud Systems**\n• 🧠 **Custom ML, NLP & Generative AI**\n• 📊 **Data Analytics & Business Dashboards**\n• 🔗 **API & System Integrations**\n\nWhich service fits your roadmap?",
  },
  {
    keywords: ["price", "cost", "pricing", "package", "rate", "charge"],
    reply: "Our transparent packages:\n\n💎 **Starter** — ₹5,000\nCustom website, SEO foundation, contact workflows, 30 days support\n\n🚀 **Professional** — ₹8,000\nFull-stack app, custom UI/UX, cloud deployment, 90 days support\n\nNeed enterprise tier or custom scope? Let's connect! 👇",
  },
  {
    keywords: ["contact", "reach", "phone", "call", "whatsapp", "email", "number", "github"],
    reply: "Direct official contacts:\n\n✉️ **mmdigitialtechsolutions@gmail.com**\n📞 **+91 9342066892**\n💬 [Direct WhatsApp Chat](https://wa.me/919342066892)\n💻 [Official GitHub](https://github.com/mmdigitialtechsolutions-afk)\n\nOr scroll to the **Contact Section** to request a personalized callback!",
  },
  {
    keywords: ["ai", "artificial intelligence", "machine learning", "ml", "llm", "gpt", "agent"],
    reply: "Our AI capabilities:\n\n🤖 **Agentic Workflows** (Self-operating AI bots)\n🔍 **RAG & Vector Retrieval** (Query internal company knowledge)\n👁️ **Vision & OCR Models**\n📈 **Predictive Analytics Pipelines**\n\n300+ successful deployments worldwide!",
  },
  {
    keywords: ["mobile", "app", "android", "ios", "flutter", "react native"],
    reply: "We design and build high-performance mobile apps:\n\n• iOS & Android native / cross-platform\n• Offline-first synchronization\n• ERP, POS & CRM integration\n\nWant to turn your app concept into a live product?",
  },
  {
    keywords: ["web", "website", "ecommerce", "e-commerce", "landing", "nextjs"],
    reply: "We engineer lightning-fast web applications built on **Next.js, TypeScript, Tailwind, and Cloud Architecture** with top Lighthouse scores & SEO optimization.",
  },
  {
    keywords: ["project", "portfolio", "case study", "example", "work"],
    reply: "We've delivered **3,400+ projects** across 12 industries! Check out our **Case Studies** section on this page to see live enterprise examples.",
  },
  {
    keywords: ["thank", "thanks", "ok", "okay", "great", "perfect", "super"],
    reply: "You're very welcome! 🔥 Reach out anytime you want to launch something great. Click **'Talk to Experts'** above to get started!",
  },
];

const FALLBACK_REPLIES = [
  "That sounds exciting! For detailed project estimation, give us a ring at **+91 9342066892** or fill out our contact form below! 🚀",
  "I'd love to help you build that! Drop your requirements in the contact form or WhatsApp us at **+91 9342066892** for instant discussion. ✨",
  "Our AI specialists are on standby! You can connect with our lead engineering team directly at **+91 9342066892**.",
];

function getReply(message: string): string {
  const lower = message.toLowerCase();
  for (const item of MINI_KNOWLEDGE) {
    if (item.keywords.some((kw) => lower.includes(kw))) {
      return item.reply;
    }
  }
  return FALLBACK_REPLIES[Math.floor(Math.random() * FALLBACK_REPLIES.length)];
}

/* ── Markdown-lite renderer ──────────────────────────────────────────── */
function renderText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <React.Fragment key={i}>
        {parts.map((part, j) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={j} className="text-white font-semibold">{part.slice(2, -2)}</strong>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
        {i < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

interface Message {
  id: string;
  role: "user" | "mini";
  text: string;
  ts: string;
}

const QUICK_PROMPTS = [
  "What services do you offer?",
  "What are your package prices?",
  "How can I contact the team?",
  "Tell me about your AI solutions",
];

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFabHovered, setIsFabHovered] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "mini",
      text: "Hi there! 😈 I'm **Mini**, your 3D AI Assistant from MM digital solution tech.\n\nAsk me about our services, package pricing, or AI builds!",
      ts: "Just now",
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300);
  }, [isOpen]);

  const now = () =>
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const sendMessage = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput("");

    const userMsg: Message = { id: Date.now().toString(), role: "user", text: msg, ts: now() };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const delay = 700 + Math.random() * 500;
    setTimeout(() => {
      const reply = getReply(msg);
      setMessages((prev) => [
        ...prev,
        { id: Date.now().toString() + "m", role: "mini", text: reply, ts: now() },
      ]);
      setIsTyping(false);
    }, delay);
  };

  const copyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "reset",
        role: "mini",
        text: "Chat memory cleared! 🧹 Ask me anything about MM digital solution tech.",
        ts: now(),
      },
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3 font-sans">
      {/* ── Chat Window Modal ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.92 }}
            transition={{ type: "spring", damping: 24, stiffness: 320 }}
            className="w-[92vw] max-w-[420px] rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.85)] border border-pink-500/20 bg-[#0B0B14] flex flex-col backdrop-blur-2xl"
            style={{ height: "560px" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-gradient-to-r from-[#1E0B2B] via-[#160D2E] to-[#0D1530] border-b border-white/10 relative overflow-hidden">
              {/* Background ambient lighting */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-500/20 rounded-full blur-xl pointer-events-none" />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-cyan-500/20 rounded-full blur-xl pointer-events-none" />

              <div className="flex items-center gap-3 relative z-10">
                {/* 3D Demon Avatar In Header */}
                <div className="relative">
                  <div className="h-11 w-11 rounded-2xl bg-gradient-to-br from-pink-500/20 via-purple-600/30 to-cyan-500/20 border border-pink-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(255,19,97,0.4)]">
                    <Animated3DDemon size={32} />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-[#0B0B14] shadow-[0_0_8px_#34D399]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-extrabold text-white tracking-wide">Mini</h3>
                    <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                      3D AI
                    </span>
                  </div>
                  <p className="text-[10px] text-[#A1A1D0] mt-0.5">MM digital solution tech assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1 relative z-10">
                <button
                  onClick={clearChat}
                  className="p-2 rounded-xl text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-all"
                  title="Clear conversation"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl text-[#A1A1AA] hover:text-white hover:bg-white/10 transition-all"
                  title="Close Mini"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#07070E] scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  {/* 3D Demon Mini Avatar next to message */}
                  {msg.role === "mini" && (
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="h-8 w-8 rounded-xl bg-pink-950/40 border border-pink-500/30 flex items-center justify-center shadow-[0_0_10px_rgba(255,19,97,0.3)]">
                        <Animated3DDemon size={24} />
                      </div>
                    </div>
                  )}

                  <div className={`group flex flex-col gap-1 max-w-[82%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div
                      className={`relative px-4 py-3 rounded-2xl text-[13px] leading-[1.65] shadow-md ${
                        msg.role === "user"
                          ? "bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white rounded-tr-xs shadow-[0_4px_20px_rgba(124,58,237,0.3)]"
                          : "bg-[#121224] border border-white/10 text-[#D8D8F0] rounded-tl-xs"
                      }`}
                    >
                      <div>{renderText(msg.text)}</div>

                      {/* Quick copy snippet */}
                      {msg.role === "mini" && (
                        <button
                          onClick={() => copyMessage(msg.id, msg.text)}
                          className="absolute -bottom-5 right-1 opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[10px] text-[#71719A] hover:text-[#00E5FF] transition-all bg-[#0B0B14] px-1.5 py-0.5 rounded-md border border-white/5"
                        >
                          {copied === msg.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                          {copied === msg.id ? "Copied" : "Copy"}
                        </button>
                      )}
                    </div>
                    <span className="text-[9px] text-[#4A4A6A] px-1">{msg.ts}</span>
                  </div>
                </div>
              ))}

              {/* 3D Animated Typing Indicator */}
              {isTyping && (
                <div className="flex gap-2.5 items-center">
                  <div className="h-8 w-8 rounded-xl bg-pink-950/40 border border-pink-500/30 flex items-center justify-center">
                    <Animated3DDemon size={24} />
                  </div>
                  <div className="bg-[#121224] border border-white/10 rounded-2xl rounded-tl-xs px-4 py-3 flex items-center gap-1.5 shadow-sm">
                    <span className="text-[11px] text-pink-300 mr-1 font-medium">Mini is thinking</span>
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-pink-500 to-cyan-400"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            <div className="px-3 py-2 bg-[#0A0A14] border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-none">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  className="flex-shrink-0 px-3.5 py-1.5 rounded-full border border-pink-500/20 bg-[#14142B] text-[11px] font-medium text-[#B8B8DC] hover:border-pink-500 hover:text-white hover:bg-pink-500/10 transition-all whitespace-nowrap shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Footer */}
            <div className="px-3.5 py-3 bg-[#0B0B16] border-t border-white/10">
              <form
                onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
                className="flex items-center gap-2 bg-[#14142B] border border-white/10 rounded-2xl px-3.5 py-2 focus-within:border-pink-500/70 focus-within:shadow-[0_0_15px_rgba(255,19,97,0.2)] transition-all"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Mini anything..."
                  className="flex-1 bg-transparent text-sm text-white placeholder-[#5A5A82] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="flex-shrink-0 h-9 w-9 rounded-xl bg-gradient-to-br from-pink-500 via-purple-600 to-cyan-400 flex items-center justify-center disabled:opacity-20 hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(236,72,153,0.4)]"
                  aria-label="Send message to Mini"
                >
                  <Send className="h-4 w-4 text-white" />
                </button>
              </form>
              <p className="text-[9px] text-center text-[#4A4A6A] mt-1.5">
                Mini 3D AI · MM digital solution tech
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3D Demon Floating Action Button (FAB) ── */}
      <div className="relative flex items-center justify-center">
        {/* Helper tooltip on initial load */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute right-20 bg-[#121226]/90 text-white text-xs font-semibold px-3 py-1.5 rounded-xl border border-pink-500/30 backdrop-blur-md shadow-xl whitespace-nowrap pointer-events-none flex items-center gap-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Chat with Mini!
          </motion.div>
        )}

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          onHoverStart={() => setIsFabHovered(true)}
          onHoverEnd={() => setIsFabHovered(false)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Open 3D Demon AI Assistant"
          className="relative h-18 w-18 rounded-full bg-gradient-to-br from-[#1E002B] via-[#4A0033] to-[#0A102E] border-2 border-pink-500/50 flex items-center justify-center shadow-[0_0_35px_rgba(255,19,97,0.55)] hover:shadow-[0_0_50px_rgba(255,19,97,0.85)] transition-all overflow-visible group"
        >
          {/* Animated 3D Demon inside FAB */}
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close-icon"
                initial={{ rotate: -90, scale: 0 }}
                animate={{ rotate: 0, scale: 1 }}
                exit={{ rotate: 90, scale: 0 }}
                transition={{ duration: 0.2 }}
                className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm"
              >
                <ChevronDown className="h-6 w-6 text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="demon-face-3d"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.2 }}
                className="relative"
              >
                <Animated3DDemon size={46} isHovered={isFabHovered} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse Ripple Effect */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full animate-ping bg-pink-500/30 pointer-events-none -z-10" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
