"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS, FEATURES } from "@/lib/constants";
import * as Icons from "lucide-react";

export default function ProcessSection() {
  return (
    <section id="about" className="py-24 relative bg-[#050508] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Features / Why Choose Us */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium mb-4"
            >
              Why Choose Us
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6 text-white"
            >
              Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Speed & Scale</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-400 mb-10"
            >
              We don't just deliver code; we deliver fully functional, deployed solutions. Our process is transparent, fast, and highly collaborative.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {FEATURES.map((feature, index) => {
                const IconComponent = (Icons as any)[feature.icon] || Icons.CheckCircle;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
                  >
                    <div className="mt-1 p-2 rounded-lg bg-blue-500/10 text-blue-400">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-400">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Process Steps */}
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-blue-500/50 via-purple-500/50 to-transparent hidden md:block" />
            
            <div className="space-y-8">
              {PROCESS_STEPS.map((step, index) => {
                const IconComponent = (Icons as any)[step.icon] || Icons.Circle;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative flex gap-6 md:gap-8 items-start"
                  >
                    {/* Step Number & Icon */}
                    <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-2xl bg-[#0F0F15] border border-white/10 shadow-xl flex items-center justify-center text-white group-hover:border-blue-500/50 transition-colors">
                      <IconComponent className="w-6 h-6 text-blue-400" />
                      <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-blue-600 text-xs flex items-center justify-center font-bold text-white shadow-lg">
                        {step.step}
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="pt-2">
                      <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{step.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
