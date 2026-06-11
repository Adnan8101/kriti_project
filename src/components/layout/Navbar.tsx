"use client";

import Link from "next/link";
import { ChefHat, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 z-50 w-full"
      style={{
        background: "rgba(10,11,16,0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)"
      }}
    >
      <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group transition-opacity hover:opacity-80">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ background: "linear-gradient(135deg, #7c5cfc, #6344d4)", boxShadow: "0 0 16px rgba(124,92,252,0.3)" }}>
            <ChefHat size={15} style={{ color: "#fff" }} />
          </div>
          <span className="text-sm font-semibold tracking-tight" style={{ color: "rgba(248,250,252,0.9)" }}>
            Culina AI
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {[
            { href: "#features", label: "Features" },
            { href: "#how-it-works", label: "How it works" },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors duration-200"
              style={{ color: "rgba(100,116,139,0.9)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "rgba(248,250,252,0.9)")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(100,116,139,0.9)")}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden md:block text-sm font-medium transition-colors duration-200"
            style={{ color: "rgba(100,116,139,0.9)" }}
            onMouseEnter={e => (e.currentTarget.style.color = "rgba(248,250,252,0.9)")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(100,116,139,0.9)")}
          >
            Log in
          </Link>
          <Link
            href="/dashboard/chat"
            className="group inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200"
            style={{
              background: "rgba(124,92,252,0.9)",
              color: "#fff",
              boxShadow: "0 0 20px rgba(124,92,252,0.2)"
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.background = "#7c5cfc";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 30px rgba(124,92,252,0.4)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.9)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(124,92,252,0.2)";
            }}
          >
            Get Started
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
