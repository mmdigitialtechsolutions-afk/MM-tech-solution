"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SNIPPETS = [
  {
    lang: "python",
    title: "whatsapp_bot.py",
    code: `# Initialize AI WhatsApp Bot
from mm_digital import Agent, WhatsApp

bot = Agent(role="Order Tracker")
bot.connect(WhatsApp(number="+91 XXXXX"))

@bot.on_message
def handle(msg):
    order_id = msg.extract_order_id()
    status = db.query_order(order_id)
    return f"Order status: {status}"

# Status: Live & serving TN customers...`,
  },
  {
    lang: "typescript",
    title: "TamilEcommerce.tsx",
    code: `// Next.js High Performance Store
import { ProductList } from "@/components";
import { Razorpay } from "tn-payments";

export default function Shop() {
  return (
    <div className="bg-[#0A0A0F] text-[#F0F0FF]">
      <header>Madurai Handloom Co.</header>
      <ProductList paymentGate={Razorpay} />
    </div>
  );
}

// Status: Deployed on Vercel (Fast)...`,
  },
  {
    lang: "python",
    title: "sales_forecast.py",
    code: `# Train forecasting model for SMB
import tensorflow as tf
import pandas as pd

data = pd.read_csv("tamilnadu_retail.csv")
model = tf.keras.Sequential([
    tf.keras.layers.Dense(64, activation='relu'),
    tf.keras.layers.Dense(1)
])

model.compile(optimizer='adam', loss='mse')
model.fit(data.x, data.y, epochs=100)
# Status: 98.6% Accuracy achieved!`,
  },
];

function highlightLine(line: string) {
  if (line.startsWith("#") || line.startsWith("//")) {
    return <span className="text-[#9999BB] italic">{line}</span>;
  }

  // Keywords regex replacement or mapping
  const words = line.split(/(\s+|\(|\)|\{|\}|\[|\]|=|\.|,|:|'[^']*'|"[^"]*")/);
  return (
    <span>
      {words.map((word, idx) => {
        const trimmed = word.trim();
        // Check if string literal
        if (
          (word.startsWith("'") && word.endsWith("'")) ||
          (word.startsWith('"') && word.endsWith('"'))
        ) {
          return (
            <span key={idx} className="text-[#00D4AA]">
              {word}
            </span>
          );
        }
        // Keywords
        if (
          [
            "from",
            "import",
            "def",
            "return",
            "as",
            "class",
            "export",
            "default",
            "function",
            "const",
            "let",
          ].includes(trimmed)
        ) {
          return (
            <span key={idx} className="text-[#6C63FF] font-bold">
              {word}
            </span>
          );
        }
        // Decorators or special names
        if (trimmed.startsWith("@") || ["Agent", "WhatsApp", "ProductList", "Razorpay", "Sequential", "Dense"].includes(trimmed)) {
          return (
            <span key={idx} className="text-[#8B5CF6]">
              {word}
            </span>
          );
        }
        // Operators & punctuation
        if (["=", "+", "-", "*", "/", "==", "=>"].includes(trimmed)) {
          return (
            <span key={idx} className="text-[#00D4AA]">
              {word}
            </span>
          );
        }
        return <span key={idx} className="text-[#F0F0FF]">{word}</span>;
      })}
    </span>
  );
}

export default function CodeTypewriter() {
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const fullText = SNIPPETS[snippetIndex].code;
    let currentLength = 0;
    let timer: NodeJS.Timeout;

    if (isTyping) {
      const type = () => {
        if (currentLength < fullText.length) {
          currentLength++;
          setDisplayedText(fullText.substring(0, currentLength));
          timer = setTimeout(type, 20); // typing speed
        } else {
          setIsTyping(false);
          timer = setTimeout(() => {
            setIsTyping(false);
          }, 3000); // Wait 3s after typing before erasing or fading
        }
      };
      type();
    } else {
      // Transition to next snippet after fading
      timer = setTimeout(() => {
        setSnippetIndex((prev) => (prev + 1) % SNIPPETS.length);
        setDisplayedText("");
        setIsTyping(true);
      }, 4000); // total pause before changing
    }

    return () => clearTimeout(timer);
  }, [snippetIndex, isTyping]);

  const currentSnippet = SNIPPETS[snippetIndex];
  const lines = displayedText.split("\n");

  return (
    <div className="w-full max-w-lg rounded-xl border border-[#2A2A3E] bg-[#16161F]/90 p-4 font-mono text-sm shadow-[0_20px_50px_rgba(108,99,255,0.25)] backdrop-blur-md">
      {/* Editor Header */}
      <div className="mb-4 flex items-center justify-between border-b border-[#2A2A3E] pb-2 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-[#EF4444]" />
          <div className="h-3 w-3 rounded-full bg-[#F59E0B]" />
          <div className="h-3 w-3 rounded-full bg-[#10B981]" />
        </div>
        <span className="text-[#9999BB] font-sans">{currentSnippet.title}</span>
        <span className="text-[#6C63FF] text-[10px] uppercase font-sans font-semibold tracking-wider">
          {currentSnippet.lang}
        </span>
      </div>

      {/* Editor Body */}
      <div className="h-[280px] overflow-y-auto pr-2 scrollbar-none text-left select-none leading-relaxed">
        {lines.map((line, index) => (
          <div key={index} className="flex gap-4">
            <span className="w-6 select-none text-right text-xs text-[#2A2A3E]">
              {index + 1}
            </span>
            <span className="flex-1 whitespace-pre-wrap font-mono text-xs md:text-sm">
              {highlightLine(line)}
              {index === lines.length - 1 && isTyping && (
                <span className="inline-block h-4 w-1.5 animate-pulse bg-[#00D4AA] ml-0.5 align-middle" />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
