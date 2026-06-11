"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight, ChefHat } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center w-full">
      {/* Soft ambient background */}
      <div className="absolute inset-0 -z-10 bg-[#0a0b10]" />

      {/* Gentle radial glows — not harsh */}
      <div className="absolute -z-10 top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(124,92,252,0.12) 0%, transparent 70%)" }} />
      <div className="absolute -z-10 bottom-0 left-1/4 w-[500px] h-[400px] rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(76,201,240,0.07) 0%, transparent 70%)" }} />
      <div className="absolute -z-10 bottom-0 right-1/4 w-[400px] h-[300px] rounded-full"
        style={{ background: "radial-gradient(ellipse, rgba(166,140,255,0.06) 0%, transparent 70%)" }} />

      {/* Subtle noise texture overlay */}
      <div className="absolute inset-0 -z-10 opacity-[0.025]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "200px" }} />

      {/* Soft grid lines */}
      <div className="absolute inset-0 -z-10"
        style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />

      <div className="container mx-auto px-4 md:px-6 text-center z-10 py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium mb-8 tracking-wide"
            style={{
              background: "rgba(124,92,252,0.08)",
              border: "1px solid rgba(124,92,252,0.2)",
              color: "rgba(166,140,255,0.9)"
            }}
          >
            <Sparkles className="h-3 w-3" />
            <span>Culina AI 2.0 — Now Available</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.05]"
            style={{ color: "rgba(248,250,252,0.95)" }}
          >
            Turn Ingredients Into{" "}
            <span className="relative inline-block">
              <span style={{
                background: "linear-gradient(135deg, #9b7dff 0%, #7c5cfc 40%, #4cc9f0 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text"
              }}>
                Extraordinary
              </span>
            </span>
            <br />
            <span style={{ color: "rgba(248,250,252,0.85)" }}>Recipes</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto max-w-xl text-base sm:text-lg md:text-xl leading-relaxed mb-10"
            style={{ color: "rgba(148,163,184,0.85)" }}
          >
            Describe what's in your kitchen and watch chef-quality, personalized recipes appear — powered by advanced AI that understands flavor.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/dashboard/chat"
              className="group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, #7c5cfc, #6344d4)",
                color: "#fff",
                boxShadow: "0 0 40px rgba(124,92,252,0.25), inset 0 1px 0 rgba(255,255,255,0.1)"
              }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 60px rgba(124,92,252,0.4), inset 0 1px 0 rgba(255,255,255,0.15)")}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 40px rgba(124,92,252,0.25), inset 0 1px 0 rgba(255,255,255,0.1)")}
            >
              <ChefHat className="h-4 w-4" />
              Start Cooking with AI
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#features"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(148,163,184,0.9)"
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)"; (e.currentTarget as HTMLElement).style.color = "rgba(248,250,252,0.95)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; (e.currentTarget as HTMLElement).style.color = "rgba(148,163,184,0.9)"; }}
            >
              See how it works
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex items-center justify-center gap-6 mt-14"
          >
            <div className="flex -space-x-2">
              {["#7c5cfc", "#4cc9f0", "#a68cff", "#10b981"].map((color, i) => (
                <div key={i} className="h-7 w-7 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                  style={{ background: color + "33", borderColor: color + "66", color }}>
                  {["A", "B", "C", "D"][i]}
                </div>
              ))}
            </div>
            <p className="text-xs" style={{ color: "rgba(100,116,139,0.9)" }}>
              <span style={{ color: "rgba(148,163,184,0.9)" }} className="font-medium">2,400+</span> recipes generated this week
            </p>
          </motion.div>
        </motion.div>

        {/* App preview card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-20 max-w-3xl relative"
        >
          {/* Glow under card */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-24"
            style={{ background: "radial-gradient(ellipse, rgba(124,92,252,0.2) 0%, transparent 70%)" }} />

          <div className="relative rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.08)", background: "rgba(26,29,36,0.8)", backdropFilter: "blur(24px)", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" }}>
            {/* Toolbar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(15,18,25,0.6)" }}>
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full" style={{ background: "#ff5f57" }} />
                <div className="h-3 w-3 rounded-full" style={{ background: "#febc2e" }} />
                <div className="h-3 w-3 rounded-full" style={{ background: "#28c840" }} />
              </div>
              <div className="flex-1 mx-4 h-5 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <span className="text-xs" style={{ color: "rgba(100,116,139,0.7)" }}>culina-ai.app/chat</span>
              </div>
            </div>

            {/* Chat preview */}
            <div className="p-6 space-y-4">
              <div className="flex gap-3 justify-end">
                <div className="rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-xs" style={{ background: "rgba(124,92,252,0.2)", border: "1px solid rgba(124,92,252,0.25)", color: "rgba(220,215,255,0.9)" }}>
                  I have chicken breast, garlic, lemon, and fresh thyme. What can I make?
                </div>
                <div className="h-7 w-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-auto" style={{ background: "rgba(76,201,240,0.2)", border: "1px solid rgba(76,201,240,0.3)", color: "#4cc9f0" }}>U</div>
              </div>

              <div className="flex gap-3">
                <div className="h-7 w-7 rounded-full shrink-0 flex items-center justify-center mt-1" style={{ background: "rgba(124,92,252,0.15)", border: "1px solid rgba(124,92,252,0.25)" }}>
                  <Sparkles className="h-3.5 w-3.5" style={{ color: "#a68cff" }} />
                </div>
                <div className="flex-1 rounded-2xl rounded-tl-sm px-5 py-4" style={{ background: "rgba(26,29,36,0.9)", border: "1px solid rgba(255,255,255,0.07)" }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-1.5 w-1.5 rounded-full" style={{ background: "#7c5cfc" }} />
                    <span className="text-xs font-semibold" style={{ color: "#9b7dff" }}>Lemon Herb Chicken Piccata</span>
                  </div>
                  <div className="space-y-2">
                    {["Pound chicken breast to even thickness...", "Season with salt, pepper, and fresh thyme...", "Sear in olive oil until golden, 4-5 min per side..."].map((line, i) => (
                      <div key={i} className="flex gap-2 text-xs" style={{ color: "rgba(148,163,184,0.7)" }}>
                        <span style={{ color: "rgba(124,92,252,0.6)" }}>0{i + 1}.</span>
                        {line}
                      </div>
                    ))}
                    <div className="flex gap-1 mt-2">
                      {[40, 65, 55].map((w, i) => (
                        <div key={i} className="h-1.5 rounded-full animate-pulse" style={{ width: `${w}px`, background: "rgba(124,92,252,0.2)", animationDelay: `${i * 0.3}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
