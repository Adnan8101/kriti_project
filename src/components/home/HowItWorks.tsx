"use client";

import { motion } from "framer-motion";
import { MessageSquare, Cpu, Sparkles, UtensilsCrossed } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Tell AI your ingredients",
    description: "Type in whatever you have in your kitchen. No formatting needed — just talk naturally.",
    icon: MessageSquare,
    color: "#7c5cfc",
  },
  {
    step: "02",
    title: "AI analyzes & pairs",
    description: "Our model instantly finds the perfect flavor combinations and cooking techniques.",
    icon: Cpu,
    color: "#4cc9f0",
  },
  {
    step: "03",
    title: "Recipe generated",
    description: "Watch as a complete, chef-tier recipe streams directly into your screen in seconds.",
    icon: Sparkles,
    color: "#a68cff",
  },
  {
    step: "04",
    title: "Cook & Enjoy",
    description: "Follow the precise instructions and enjoy your completely personalized meal.",
    icon: UtensilsCrossed,
    color: "#10b981",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10" style={{ background: "#070810" }} />
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(76,201,240,0.2), transparent)" }} />

      {/* Ambient glow */}
      <div className="absolute -z-10 top-0 right-0 w-[500px] h-[500px]"
        style={{ background: "radial-gradient(ellipse at top right, rgba(76,201,240,0.05) 0%, transparent 60%)" }} />
      <div className="absolute -z-10 bottom-0 left-0 w-[400px] h-[400px]"
        style={{ background: "radial-gradient(ellipse at bottom left, rgba(124,92,252,0.06) 0%, transparent 60%)" }} />

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left: Text + Steps */}
          <div className="flex-1 max-w-lg">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium mb-6 tracking-wide"
                style={{ background: "rgba(76,201,240,0.07)", border: "1px solid rgba(76,201,240,0.18)", color: "rgba(76,201,240,0.8)" }}>
                <Sparkles className="h-3 w-3" />
                How it works
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5 leading-tight" style={{ color: "rgba(248,250,252,0.95)" }}>
                From empty fridge to{" "}
                <span style={{
                  background: "linear-gradient(135deg, #7c5cfc, #a68cff)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text"
                }}>
                  Michelin star
                </span>
              </h2>
              <p className="text-base md:text-lg leading-relaxed mb-12" style={{ color: "rgba(100,116,139,0.9)" }}>
                Don't waste time scrolling through cooking blogs. Get exactly what you need in four elegant steps.
              </p>
            </motion.div>

            <div className="space-y-6 relative">
              {/* Vertical connector line */}
              <div className="absolute left-[22px] top-12 bottom-12 w-px"
                style={{ background: "linear-gradient(180deg, rgba(124,92,252,0.3), rgba(16,185,129,0.3))" }} />

              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex gap-5 relative z-10"
                  >
                    {/* Step number / icon */}
                    <div className="shrink-0 h-11 w-11 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300"
                      style={{
                        background: step.color + "15",
                        border: `1px solid ${step.color}35`,
                        color: step.color
                      }}>
                      <Icon className="h-4 w-4" />
                    </div>

                    <div className="pt-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-medium" style={{ color: step.color + "99" }}>{step.step}</span>
                        <h3 className="text-sm font-semibold" style={{ color: "rgba(248,250,252,0.9)" }}>{step.title}</h3>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "rgba(100,116,139,0.8)" }}>{step.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: App mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full max-w-md relative"
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 -z-10"
              style={{ background: "radial-gradient(ellipse, rgba(124,92,252,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />

            <div className="rounded-3xl overflow-hidden"
              style={{
                background: "rgba(20,22,30,0.9)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(24px)",
                boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)"
              }}>
              {/* Toolbar */}
              <div className="flex items-center gap-2 px-5 py-3.5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#ff5f57" }} />
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#febc2e" }} />
                  <div className="h-2.5 w-2.5 rounded-full" style={{ background: "#28c840" }} />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs" style={{ color: "rgba(100,116,139,0.6)" }}>Culina AI — Chat</span>
                </div>
              </div>

              {/* Chat area */}
              <div className="p-5 space-y-5 min-h-[400px]">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="max-w-[75%] rounded-2xl rounded-tr-sm px-4 py-3 text-xs leading-relaxed"
                    style={{ background: "rgba(124,92,252,0.2)", border: "1px solid rgba(124,92,252,0.25)", color: "rgba(220,215,255,0.9)" }}>
                    I have chicken breast, garlic, and heavy cream. What can I make?
                  </div>
                </div>

                {/* AI message */}
                <div className="flex gap-3">
                  <div className="h-7 w-7 rounded-full shrink-0 flex items-center justify-center"
                    style={{ background: "rgba(124,92,252,0.12)", border: "1px solid rgba(124,92,252,0.2)" }}>
                    <Sparkles className="h-3 w-3" style={{ color: "#a68cff" }} />
                  </div>
                  <div className="flex-1 rounded-2xl rounded-tl-sm px-4 py-3"
                    style={{ background: "rgba(30,33,44,0.9)", border: "1px solid rgba(255,255,255,0.07)" }}>
                    <div className="text-xs font-semibold mb-2.5" style={{ color: "#9b7dff" }}>
                      🍗 Creamy Garlic Chicken
                    </div>
                    <div className="space-y-1.5">
                      {[
                        "Season chicken with salt & pepper.",
                        "Sear in a hot pan until golden.",
                        "Add minced garlic, cook 1 minute.",
                        "Pour in heavy cream, simmer 5 min.",
                      ].map((line, i) => (
                        <div key={i} className="flex gap-2 text-xs" style={{ color: "rgba(148,163,184,0.7)" }}>
                          <span style={{ color: "rgba(124,92,252,0.5)" }}>0{i + 1}.</span>
                          {line}
                        </div>
                      ))}
                      <div className="flex gap-1 mt-3 pt-2 border-t" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
                        <div className="h-1.5 w-8 rounded-full animate-pulse" style={{ background: "rgba(124,92,252,0.3)" }} />
                        <div className="h-1.5 w-12 rounded-full animate-pulse" style={{ background: "rgba(124,92,252,0.2)", animationDelay: "0.2s" }} />
                        <div className="h-1.5 w-6 rounded-full animate-pulse" style={{ background: "rgba(124,92,252,0.15)", animationDelay: "0.4s" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Second user message */}
                <div className="flex justify-end">
                  <div className="max-w-[60%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs"
                    style={{ background: "rgba(124,92,252,0.15)", border: "1px solid rgba(124,92,252,0.18)", color: "rgba(200,190,255,0.8)" }}>
                    Can you add a mushroom variation?
                  </div>
                </div>
              </div>

              {/* Input area */}
              <div className="px-5 pb-5">
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-full"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <span className="flex-1 text-xs" style={{ color: "rgba(100,116,139,0.5)" }}>I have chicken, garlic, and heavy cream...</span>
                  <div className="h-6 w-6 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(124,92,252,0.8)" }}>
                    <svg className="h-2.5 w-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
