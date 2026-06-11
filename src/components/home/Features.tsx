"use client";

import { motion } from "framer-motion";
import { Bot, Sparkles, ScrollText, History, Zap, Bookmark } from "lucide-react";

const features = [
  {
    name: "AI Recipe Generation",
    description: "Our proprietary AI understands your ingredients and generates chef-quality recipes in seconds.",
    icon: Bot,
    gradient: "from-violet-500/10 to-purple-500/5",
    iconColor: "#9b7dff",
    iconBg: "rgba(124,92,252,0.1)",
    iconBorder: "rgba(124,92,252,0.2)",
  },
  {
    name: "Smart Ingredient Detection",
    description: "Simply list what's in your fridge, and we'll figure out the perfect culinary combination.",
    icon: Sparkles,
    gradient: "from-cyan-500/10 to-blue-500/5",
    iconColor: "#4cc9f0",
    iconBg: "rgba(76,201,240,0.1)",
    iconBorder: "rgba(76,201,240,0.2)",
  },
  {
    name: "Detailed Instructions",
    description: "Get step-by-step, easy-to-follow cooking instructions tailored to your skill level.",
    icon: ScrollText,
    gradient: "from-emerald-500/10 to-teal-500/5",
    iconColor: "#10b981",
    iconBg: "rgba(16,185,129,0.1)",
    iconBorder: "rgba(16,185,129,0.2)",
  },
  {
    name: "Save & Organize",
    description: "Bookmark your favorite AI-generated recipes to your personal culinary dashboard.",
    icon: Bookmark,
    gradient: "from-amber-500/10 to-orange-500/5",
    iconColor: "#f59e0b",
    iconBg: "rgba(245,158,11,0.1)",
    iconBorder: "rgba(245,158,11,0.2)",
  },
  {
    name: "Lightning Fast",
    description: "Experience real-time recipe streaming without waiting for traditional loading screens.",
    icon: Zap,
    gradient: "from-rose-500/10 to-pink-500/5",
    iconColor: "#f43f5e",
    iconBg: "rgba(244,63,94,0.1)",
    iconBorder: "rgba(244,63,94,0.2)",
  },
  {
    name: "Recipe History",
    description: "Never lose a great meal idea. Automatically track everything you've ever generated.",
    icon: History,
    gradient: "from-violet-500/10 to-indigo-500/5",
    iconColor: "#818cf8",
    iconBg: "rgba(129,140,248,0.1)",
    iconBorder: "rgba(129,140,248,0.2)",
  },
];

export function Features() {
  return (
    <section id="features" className="py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10" style={{ background: "#0a0b10" }} />
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(124,92,252,0.3), transparent)" }} />
      <div className="absolute bottom-0 inset-x-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(76,201,240,0.2), transparent)" }} />

      {/* Ambient light */}
      <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(124,92,252,0.05) 0%, transparent 70%)" }} />

      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium mb-5 tracking-wide"
            style={{ background: "rgba(124,92,252,0.08)", border: "1px solid rgba(124,92,252,0.18)", color: "rgba(166,140,255,0.85)" }}>
            <Sparkles className="h-3 w-3" />
            Features
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight mb-5 leading-tight" style={{ color: "rgba(248,250,252,0.95)" }}>
            Everything you need to{" "}
            <span style={{
              background: "linear-gradient(135deg, #9b7dff, #4cc9f0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>
              cook like a pro
            </span>
          </h2>
          <p className="text-base md:text-lg leading-relaxed" style={{ color: "rgba(100,116,139,0.9)" }}>
            A carefully crafted suite of AI cooking tools designed to elevate your everyday meals into something remarkable.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl p-6 cursor-default transition-all duration-300"
                style={{
                  background: "rgba(26,29,36,0.6)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  backdropFilter: "blur(12px)"
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(26,29,36,0.85)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 20px 40px rgba(0,0,0,0.3)`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(26,29,36,0.6)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.06)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "none";
                }}
              >
                {/* Icon */}
                <div className="h-11 w-11 rounded-xl flex items-center justify-center mb-5 transition-all duration-300"
                  style={{ background: feature.iconBg, border: `1px solid ${feature.iconBorder}` }}>
                  <Icon className="h-5 w-5" style={{ color: feature.iconColor }} />
                </div>

                <h3 className="text-base font-semibold mb-2" style={{ color: "rgba(248,250,252,0.9)" }}>
                  {feature.name}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(100,116,139,0.85)" }}>
                  {feature.description}
                </p>

                {/* Subtle hover glow in corner */}
                <div className="absolute top-0 right-0 w-24 h-24 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top right, ${feature.iconColor}10, transparent 70%)` }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
