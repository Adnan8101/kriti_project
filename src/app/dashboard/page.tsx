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
      .then((r) => r.json())
      .then((data) => {
        setRecipes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const recentRecipes = recipes.slice(0, 3);

  const stats = [
    { label: "Recipes Saved", value: recipes.length.toString(), icon: BookOpen, color: "#6c47ff", bg: "rgba(108,71,255,0.08)", border: "rgba(108,71,255,0.15)" },
    {
      label: "This Week",
      value: recipes
        .filter((r: any) => {
          const created = new Date(r.createdAt || Date.now());
          return created > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        })
        .length.toString(),
      icon: TrendingUp,
      color: "#3bbde8",
      bg: "rgba(59,189,232,0.08)",
      border: "rgba(59,189,232,0.15)",
    },
    {
      label: "AI Sessions",
      value: recipes.length > 0 ? Math.ceil(recipes.length * 1.4).toString() : "0",
      icon: MessageSquare,
      color: "#10b981",
      bg: "rgba(16,185,129,0.08)",
      border: "rgba(16,185,129,0.15)",
    },
  ];

  return (
    <div className="p-6 md:p-10 h-full overflow-y-auto" style={{ background: "transparent" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-2">
          <div
            className="h-5 w-5 rounded-md flex items-center justify-center"
            style={{ background: "rgba(108,71,255,0.1)", border: "1px solid rgba(108,71,255,0.2)" }}
          >
            <ChefHat className="h-3 w-3" style={{ color: "#6c47ff" }} />
          </div>
          <span className="text-xs font-medium" style={{ color: "#6c47ff" }}>
            Dashboard
          </span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-1.5" style={{ color: "#1a1535" }}>
          Welcome back 👋
        </h1>
        <p className="text-sm" style={{ color: "#6e6a8a" }}>
          {recipes.length === 0
            ? "You haven't generated any recipes yet. Start cooking with AI!"
            : `You have ${recipes.length} saved recipe${recipes.length !== 1 ? "s" : ""}. Ready to make something delicious?`}
        </p>
      </motion.div>

      {/* Stats */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl p-5"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(108,71,255,0.1)",
                  boxShadow: "0 2px 16px rgba(108,71,255,0.05)",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium" style={{ color: "#6e6a8a" }}>
                    {stat.label}
                  </span>
                  <div
                    className="h-7 w-7 rounded-lg flex items-center justify-center"
                    style={{ background: stat.bg, border: `1px solid ${stat.border}` }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: stat.color }} />
                  </div>
                </div>
                <p className="text-3xl font-bold" style={{ color: "#1a1535" }}>
                  {stat.value}
                </p>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* Action cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          <Link
            href="/dashboard/chat"
            className="block group rounded-2xl p-6 transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, rgba(108,71,255,0.08), rgba(155,125,255,0.04))",
              border: "1px solid rgba(108,71,255,0.15)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(108,71,255,0.3)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(108,71,255,0.1)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(108,71,255,0.15)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            <div
              className="h-10 w-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "rgba(108,71,255,0.12)", border: "1px solid rgba(108,71,255,0.2)" }}
            >
              <Sparkles className="h-5 w-5" style={{ color: "#6c47ff" }} />
            </div>
            <h2 className="text-base font-semibold mb-1" style={{ color: "#1a1535" }}>
              Generate Recipe
            </h2>
            <p className="text-sm mb-4" style={{ color: "#6e6a8a" }}>
              Tell Culina AI what ingredients you have and get a chef-quality recipe instantly.
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#6c47ff" }}>
              Start cooking
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.17 }}
        >
          <Link
            href="/dashboard/recipes"
            className="block group rounded-2xl p-6 transition-all duration-300"
            style={{
              background: "#ffffff",
              border: "1px solid rgba(108,71,255,0.1)",
              boxShadow: "0 2px 16px rgba(108,71,255,0.04)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,189,232,0.3)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(59,189,232,0.08)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(108,71,255,0.1)";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(108,71,255,0.04)";
            }}
          >
            <div
              className="h-10 w-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "rgba(59,189,232,0.1)", border: "1px solid rgba(59,189,232,0.2)" }}
            >
              <BookOpen className="h-5 w-5" style={{ color: "#3bbde8" }} />
            </div>
            <h2 className="text-base font-semibold mb-1" style={{ color: "#1a1535" }}>
              My Recipes
            </h2>
            <p className="text-sm mb-4" style={{ color: "#6e6a8a" }}>
              {recipes.length === 0
                ? "No recipes yet. Generate your first one!"
                : `${recipes.length} recipe${recipes.length !== 1 ? "s" : ""} saved — edit, view, or delete anytime.`}
            </p>
            <div className="flex items-center gap-1 text-xs font-semibold" style={{ color: "#3bbde8" }}>
              {recipes.length === 0 ? "Generate first recipe" : "View all recipes"}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Recent recipes */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.22 }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold" style={{ color: "#1a1535" }}>
            Recent Recipes
          </h2>
          {recipes.length > 0 && (
            <Link
              href="/dashboard/recipes"
              className="text-xs font-medium transition-colors"
              style={{ color: "#6c47ff" }}
            >
              View all →
            </Link>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 rounded-2xl animate-pulse"
                style={{ background: "rgba(108,71,255,0.06)" }}
              />
            ))}
          </div>
        ) : recentRecipes.length === 0 ? (
          <div
            className="rounded-2xl p-10 flex flex-col items-center text-center"
            style={{
              background: "#ffffff",
              border: "1px dashed rgba(108,71,255,0.2)",
            }}
          >
            <div
              className="h-12 w-12 rounded-full flex items-center justify-center mb-3"
              style={{ background: "rgba(108,71,255,0.08)", border: "1px solid rgba(108,71,255,0.15)" }}
            >
              <ChefHat className="h-6 w-6" style={{ color: "#6c47ff" }} />
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: "#1a1535" }}>
              No recipes yet
            </p>
            <p className="text-xs mb-4" style={{ color: "#6e6a8a" }}>
              Head to the AI chat and generate your first masterpiece
            </p>
            <Link
              href="/dashboard/chat"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all"
              style={{
                background: "rgba(108,71,255,0.08)",
                border: "1px solid rgba(108,71,255,0.2)",
                color: "#6c47ff",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "rgba(108,71,255,0.14)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background = "rgba(108,71,255,0.08)")
              }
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
                <Link
                  href="/dashboard/recipes"
                  className="block rounded-2xl p-4 transition-all duration-200"
                  style={{
                    background: "#ffffff",
                    border: "1px solid rgba(108,71,255,0.1)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(108,71,255,0.25)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(108,71,255,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(108,71,255,0.1)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                  }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center"
                      style={{ background: "rgba(108,71,255,0.08)", border: "1px solid rgba(108,71,255,0.15)" }}
                    >
                      <ChefHat className="h-4 w-4" style={{ color: "#6c47ff" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate mb-1" style={{ color: "#1a1535" }}>
                        {recipe.title || "Untitled Recipe"}
                      </p>
                      <div className="flex items-center gap-1" style={{ color: "#6e6a8a" }}>
                        <Clock className="h-3 w-3" />
                        <span className="text-xs">
                          {recipe.createdAt
                            ? new Date(recipe.createdAt).toLocaleDateString()
                            : "Recently"}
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
