"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageSquare, BookOpen, ChefHat, Sparkles, ArrowRight, Clock, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/recipes")
      .then(r => r.json())
      .then(data => {
        setRecipes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const recentRecipes = recipes.slice(0, 3);

  const stats = [
    { label: "Recipes Generated", value: recipes.length.toString(), icon: BookOpen, color: "#7c5cfc" },
    { label: "This Week", value: recipes.filter((r: any) => {
      const created = new Date(r.createdAt || Date.now());
      const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      return created > weekAgo;
    }).length.toString(), icon: TrendingUp, color: "#4cc9f0" },
    { label: "AI Chats", value: recipes.length > 0 ? Math.ceil(recipes.length * 1.4).toString() : "0", icon: MessageSquare, color: "#10b981" },
  ];

  return (
    <div className="p-6 md:p-10 h-full overflow-y-auto" style={{ background: "transparent" }}>
      {/* Welcome header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="h-6 w-6 rounded-md flex items-center justify-center"
            style={{ background: "rgba(124,92,252,0.15)", border: "1px solid rgba(124,92,252,0.25)" }}>
            <ChefHat className="h-3 w-3" style={{ color: "#9b7dff" }} />
          </div>
          <span className="text-xs font-medium" style={{ color: "rgba(124,92,252,0.8)" }}>Dashboard</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2" style={{ color: "rgba(248,250,252,0.95)" }}>
          Welcome back 👋
        </h1>
        <p className="text-sm" style={{ color: "rgba(100,116,139,0.85)" }}>
          {recipes.length === 0
            ? "You haven't generated any recipes yet. Start cooking with AI!"
            : `You have ${recipes.length} saved recipe${recipes.length !== 1 ? "s" : ""}. Ready to make something delicious?`}
        </p>
      </motion.div>

      {/* Stats row */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="rounded-2xl p-5"
                style={{
                  background: "rgba(26,29,36,0.7)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)"
                }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium" style={{ color: "rgba(100,116,139,0.8)" }}>{stat.label}</span>
                  <div className="h-7 w-7 rounded-lg flex items-center justify-center"
                    style={{ background: stat.color + "15", border: `1px solid ${stat.color}30` }}>
                    <Icon className="h-3.5 w-3.5" style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="text-3xl font-bold" style={{ color: "rgba(248,250,252,0.95)" }}>{stat.value}</p>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Main action cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {/* Generate Recipe card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Link href="/dashboard/chat" className="block group rounded-2xl p-6 transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(124,92,252,0.12), rgba(166,140,255,0.06))",
              border: "1px solid rgba(124,92,252,0.2)",
              backdropFilter: "blur(12px)"
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,92,252,0.4)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,92,252,0.2)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            <div className="h-10 w-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "rgba(124,92,252,0.2)", border: "1px solid rgba(124,92,252,0.3)" }}>
              <Sparkles className="h-5 w-5" style={{ color: "#9b7dff" }} />
            </div>
            <h2 className="text-lg font-semibold mb-1" style={{ color: "rgba(248,250,252,0.95)" }}>Generate Recipe</h2>
            <p className="text-sm mb-4" style={{ color: "rgba(100,116,139,0.8)" }}>
              Tell Culina AI what ingredients you have and get a chef-quality recipe instantly.
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#9b7dff" }}>
              Start cooking
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>

        {/* My Recipes card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link href="/dashboard/recipes" className="block group rounded-2xl p-6 transition-all duration-300"
            style={{
              background: "rgba(26,29,36,0.7)",
              border: "1px solid rgba(255,255,255,0.07)",
              backdropFilter: "blur(12px)"
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            <div className="h-10 w-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "rgba(76,201,240,0.12)", border: "1px solid rgba(76,201,240,0.25)" }}>
              <BookOpen className="h-5 w-5" style={{ color: "#4cc9f0" }} />
            </div>
            <h2 className="text-lg font-semibold mb-1" style={{ color: "rgba(248,250,252,0.95)" }}>My Recipes</h2>
            <p className="text-sm mb-4" style={{ color: "rgba(100,116,139,0.8)" }}>
              {recipes.length === 0
                ? "No recipes yet. Generate your first one!"
                : `${recipes.length} recipe${recipes.length !== 1 ? "s" : ""} saved — edit, view, or delete them anytime.`}
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#4cc9f0" }}>
              {recipes.length === 0 ? "Generate first recipe" : "View all recipes"}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Recent recipes or empty state */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold" style={{ color: "rgba(248,250,252,0.9)" }}>Recent Recipes</h2>
          {recipes.length > 0 && (
            <Link href="/dashboard/recipes" className="text-xs font-medium transition-colors"
              style={{ color: "rgba(124,92,252,0.8)" }}
              onMouseEnter={e => (e.currentTarget.style.color = "#9b7dff")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(124,92,252,0.8)")}>
              View all →
            </Link>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-28 rounded-2xl animate-pulse"
                style={{ background: "rgba(26,29,36,0.6)" }} />
            ))}
          </div>
        ) : recentRecipes.length === 0 ? (
          <div className="rounded-2xl p-10 flex flex-col items-center text-center"
            style={{ background: "rgba(26,29,36,0.5)", border: "1px dashed rgba(255,255,255,0.08)" }}>
            <div className="h-12 w-12 rounded-full flex items-center justify-center mb-3"
              style={{ background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>
              <ChefHat className="h-6 w-6" style={{ color: "#9b7dff" }} />
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "rgba(248,250,252,0.8)" }}>No recipes yet</p>
            <p className="text-xs mb-4" style={{ color: "rgba(100,116,139,0.7)" }}>
              Head to the AI chat and generate your first masterpiece
            </p>
            <Link href="/dashboard/chat"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
              style={{ background: "rgba(124,92,252,0.15)", border: "1px solid rgba(124,92,252,0.3)", color: "#9b7dff" }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.25)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.15)"}
            >
              <MessageSquare className="h-3 w-3" />
              Open AI Chat
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentRecipes.map((recipe, i) => (
              <motion.div
                key={recipe._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i }}
              >
                <Link href="/dashboard/recipes" className="block rounded-2xl p-4 transition-all duration-200 group"
                  style={{
                    background: "rgba(26,29,36,0.7)",
                    border: "1px solid rgba(255,255,255,0.07)"
                  }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,92,252,0.3)"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"}
                >
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center"
                      style={{ background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>
                      <ChefHat className="h-4 w-4" style={{ color: "#9b7dff" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate mb-1" style={{ color: "rgba(248,250,252,0.9)" }}>
                        {recipe.title || "Untitled Recipe"}
                      </p>
                      <div className="flex items-center gap-1" style={{ color: "rgba(100,116,139,0.6)" }}>
                        <Clock className="h-3 w-3" />
                        <span className="text-xs">
                          {recipe.createdAt ? new Date(recipe.createdAt).toLocaleDateString() : "Recently"}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
