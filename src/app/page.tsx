import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Features } from "@/components/home/Features";
import { HowItWorks } from "@/components/home/HowItWorks";
import Link from "next/link";
import { ChefHat } from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-14">
        <Hero />
        <Features />
        <HowItWorks />
      </main>

      {/* Footer */}
      <footer style={{ background: "#070810", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="container mx-auto px-4 md:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 opacity-60 hover:opacity-90 transition-opacity">
            <div className="flex h-6 w-6 items-center justify-center rounded-md"
              style={{ background: "linear-gradient(135deg, #7c5cfc, #6344d4)" }}>
              <ChefHat size={13} style={{ color: "#fff" }} />
            </div>
            <span className="text-sm font-semibold" style={{ color: "rgba(248,250,252,0.8)" }}>Culina AI</span>
          </Link>
          <nav className="flex items-center gap-6 text-xs" style={{ color: "rgba(100,116,139,0.7)" }}>
            <Link href="#features" className="hover:text-slate-300 transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-slate-300 transition-colors">How it works</Link>
            <Link href="/login" className="hover:text-slate-300 transition-colors">Log in</Link>
          </nav>
          <p className="text-xs" style={{ color: "rgba(71,85,105,0.7)" }}>
            © 2026 Culina AI. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
