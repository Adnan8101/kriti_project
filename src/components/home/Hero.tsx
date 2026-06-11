"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Sparkles, ArrowRight, ChefHat } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center w-full">
      {/* ── Background Video ── */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover -z-30"
      >
        <source src="/Create_a_premium_SaaS_hero_vid.mp4" type="video/mp4" />
      </video>

      {/* ── Soft white wash over video so text stays readable ── */}
      <div className="absolute inset-0 -z-20 bg-white/70" />

      {/* ── Gentle colour tints ── */}
      <div
        className="absolute -z-10 top-[-8%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(108,71,255,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute -z-10 bottom-0 left-1/4 w-[500px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(59,189,232,0.06) 0%, transparent 70%)",
        }}
      />

      {/* ── Content ── */}
      <div className="container mx-auto px-4 md:px-6 text-center z-10 py-36">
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
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold mb-8 tracking-wide"
            style={{
              background: "rgba(108,71,255,0.08)",
              border: "1px solid rgba(108,71,255,0.2)",
              color: "#6c47ff",
            }}
          >
            <Sparkles className="h-3 w-3" />
            Culina AI 2.0 — Now Available
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight mb-6 leading-[1.05]"
            style={{ color: "#1a1535" }}
          >
            Turn Ingredients Into{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #6c47ff 0%, #9b7dff 50%, #3bbde8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Extraordinary
            </span>
            <br />
            Recipes
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mx-auto max-w-xl text-base sm:text-lg md:text-xl leading-relaxed mb-10"
            style={{ color: "#4e4a6d" }}
          >
            Describe what's in your kitchen and watch chef-quality, personalised
            recipes appear — powered by AI that truly understands flavour.
          </motion.p>

          {/* CTA row */}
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
                background: "linear-gradient(135deg, #6c47ff, #5535d4)",
                color: "#fff",
                boxShadow:
                  "0 4px 24px rgba(108,71,255,0.3), inset 0 1px 0 rgba(255,255,255,0.15)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.boxShadow =
                  "0 8px 32px rgba(108,71,255,0.45), inset 0 1px 0 rgba(255,255,255,0.2)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.boxShadow =
                  "0 4px 24px rgba(108,71,255,0.3), inset 0 1px 0 rgba(255,255,255,0.15)")
              }
            >
              <ChefHat className="h-4 w-4" />
              Start Cooking with AI
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#features"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-all duration-200"
              style={{
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(108,71,255,0.15)",
                color: "#4e4a6d",
                backdropFilter: "blur(8px)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(255,255,255,0.9)";
                (e.currentTarget as HTMLElement).style.color = "#1a1535";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background =
                  "rgba(255,255,255,0.7)";
                (e.currentTarget as HTMLElement).style.color = "#4e4a6d";
              }}
            >
              See how it works
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex items-center justify-center gap-4 mt-14"
          >
            <div className="flex -space-x-2">
              {["#6c47ff", "#3bbde8", "#9b7dff", "#10b981"].map((color, i) => (
                <div
                  key={i}
                  className="h-7 w-7 rounded-full border-2 flex items-center justify-center text-xs font-bold"
                  style={{
                    background: color + "22",
                    borderColor: "#fff",
                    color,
                  }}
                >
                  {["A", "B", "C", "D"][i]}
                </div>
              ))}
            </div>
            <p className="text-xs" style={{ color: "#6e6a8a" }}>
              <span style={{ color: "#1a1535" }} className="font-semibold">
                2,400+
              </span>{" "}
              recipes generated this week
            </p>
          </motion.div>
        </motion.div>

        {/* ── App preview card ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-20 max-w-3xl relative"
        >
          {/* Glow under card */}
          <div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-20 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse, rgba(108,71,255,0.15) 0%, transparent 70%)",
              filter: "blur(16px)",
            }}
          />

          <div
            className="relative rounded-2xl overflow-hidden"
            style={{
              border: "1px solid rgba(108,71,255,0.15)",
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(24px)",
              boxShadow:
                "0 20px 60px rgba(108,71,255,0.1), 0 1px 0 rgba(255,255,255,0.9) inset",
            }}
          >
            {/* Window chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b"
              style={{
                borderColor: "rgba(108,71,255,0.08)",
                background: "rgba(248,247,255,0.9)",
              }}
            >
              <div className="flex gap-1.5">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ background: "#ff5f57" }}
                />
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ background: "#febc2e" }}
                />
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ background: "#28c840" }}
                />
              </div>
              <div
                className="flex-1 mx-4 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(108,71,255,0.06)",
                  border: "1px solid rgba(108,71,255,0.1)",
                }}
              >
                <span className="text-xs" style={{ color: "#9b7dff" }}>
                  culina-ai.app/chat
                </span>
              </div>
            </div>

            {/* Chat preview */}
            <div className="p-6 space-y-4">
              <div className="flex gap-3 justify-end">
                <div
                  className="rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-xs"
                  style={{
                    background: "rgba(108,71,255,0.08)",
                    border: "1px solid rgba(108,71,255,0.15)",
                    color: "#3d3760",
                  }}
                >
                  I have chicken breast, garlic, lemon, and fresh thyme. What
                  can I make?
                </div>
                <div
                  className="h-7 w-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-auto"
                  style={{
                    background: "rgba(59,189,232,0.15)",
                    border: "1px solid rgba(59,189,232,0.3)",
                    color: "#3bbde8",
                  }}
                >
                  U
                </div>
              </div>

              <div className="flex gap-3">
                <div
                  className="h-7 w-7 rounded-full shrink-0 flex items-center justify-center mt-1"
                  style={{
                    background: "rgba(108,71,255,0.1)",
                    border: "1px solid rgba(108,71,255,0.2)",
                  }}
                >
                  <Sparkles
                    className="h-3.5 w-3.5"
                    style={{ color: "#6c47ff" }}
                  />
                </div>
                <div
                  className="flex-1 rounded-2xl rounded-tl-sm px-5 py-4"
                  style={{
                    background: "rgba(255,255,255,0.95)",
                    border: "1px solid rgba(108,71,255,0.1)",
                    boxShadow: "0 2px 12px rgba(108,71,255,0.06)",
                  }}
                >
                  <div
                    className="flex items-center gap-2 mb-3"
                  >
                    <div
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: "#6c47ff" }}
                    />
                    <span
                      className="text-xs font-semibold"
                      style={{ color: "#6c47ff" }}
                    >
                      Lemon Herb Chicken Piccata
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {[
                      "Pound chicken breast to even thickness...",
                      "Season with salt, pepper & fresh thyme...",
                      "Sear in olive oil until golden, 4-5 min...",
                    ].map((line, i) => (
                      <div
                        key={i}
                        className="flex gap-2 text-xs"
                        style={{ color: "#6e6a8a" }}
                      >
                        <span style={{ color: "rgba(108,71,255,0.5)" }}>
                          0{i + 1}.
                        </span>
                        {line}
                      </div>
                    ))}
                    <div className="flex gap-1 mt-2">
                      {[40, 65, 55].map((w, i) => (
                        <div
                          key={i}
                          className="h-1.5 rounded-full animate-pulse"
                          style={{
                            width: `${w}px`,
                            background: "rgba(108,71,255,0.15)",
                            animationDelay: `${i * 0.3}s`,
                          }}
                        />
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
