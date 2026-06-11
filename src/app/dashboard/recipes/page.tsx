"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Trash2, Edit3, ChefHat, MessageSquare, Search, Clock, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function MyRecipesPage() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingRecipe, setEditingRecipe] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [viewingRecipe, setViewingRecipe] = useState<any>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const res = await fetch("/api/recipes");
      const data = await res.json();
      setRecipes(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const deleteRecipe = async (id: string) => {
    try {
      await fetch(`/api/recipes/${id}`, { method: "DELETE" });
      setRecipes(recipes.filter((r) => r._id !== id));
      setDeleteConfirm(null);
    } catch (e) {
      console.error(e);
    }
  };

  const saveEdit = async () => {
    if (!editingRecipe) return;
    try {
      const res = await fetch(`/api/recipes/${editingRecipe._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editingRecipe.title,
          fullText: editingRecipe.fullText,
        }),
      });
      if (res.ok) {
        setRecipes(
          recipes.map((r) => (r._id === editingRecipe._id ? editingRecipe : r))
        );
        setEditingRecipe(null);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filtered = recipes.filter((r) =>
    r.title?.toLowerCase().includes(search.toLowerCase()) ||
    r.description?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="p-6 md:p-10 h-full overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-52 rounded-2xl animate-pulse"
              style={{ background: "rgba(26,29,36,0.7)" }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 h-full overflow-y-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-1.5" style={{ color: "rgba(248,250,252,0.95)" }}>
            My Recipes
          </h1>
          <p className="text-sm" style={{ color: "rgba(100,116,139,0.85)" }}>
            {recipes.length === 0
              ? "No recipes yet — generate your first one!"
              : `${recipes.length} saved recipe${recipes.length !== 1 ? "s" : ""} — all your AI-generated culinary creations.`}
          </p>
        </div>
        <Link
          href="/dashboard/chat"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shrink-0 transition-all"
          style={{
            background: "rgba(124,92,252,0.15)",
            border: "1px solid rgba(124,92,252,0.3)",
            color: "#9b7dff",
          }}
          onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.25)"}
          onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.15)"}
        >
          <MessageSquare className="h-4 w-4" />
          New Recipe
        </Link>
      </motion.div>

      {/* Search bar */}
      {recipes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mb-6"
        >
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none"
            style={{ color: "rgba(100,116,139,0.5)" }} />
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:max-w-xs pl-9 pr-4 py-2 rounded-full text-sm outline-none transition-all"
            style={{
              background: "rgba(26,29,36,0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(248,250,252,0.85)",
            }}
          />
        </motion.div>
      )}

      {/* Empty state */}
      {recipes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center justify-center p-16 mt-8 text-center rounded-3xl"
          style={{
            background: "rgba(26,29,36,0.5)",
            border: "1px dashed rgba(255,255,255,0.08)",
          }}
        >
          <div className="h-16 w-16 rounded-full flex items-center justify-center mb-4"
            style={{ background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>
            <ChefHat size={32} style={{ color: "#9b7dff" }} />
          </div>
          <h3 className="text-xl font-bold mb-2" style={{ color: "rgba(248,250,252,0.9)" }}>No recipes yet</h3>
          <p className="text-sm max-w-sm mb-6" style={{ color: "rgba(100,116,139,0.8)" }}>
            You haven't generated any recipes yet. Head over to the AI chat to create your first masterpiece.
          </p>
          <Link
            href="/dashboard/chat"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all"
            style={{
              background: "linear-gradient(135deg, #7c5cfc, #6344d4)",
              color: "#fff",
              boxShadow: "0 0 30px rgba(124,92,252,0.25)",
            }}
          >
            <MessageSquare className="h-4 w-4" />
            Generate My First Recipe
          </Link>
        </motion.div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16" style={{ color: "rgba(100,116,139,0.7)" }}>
          <p className="text-sm">No recipes match &ldquo;{search}&rdquo;</p>
        </div>
      ) : (
        /* Recipe grid */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filtered.map((recipe, i) => (
              <motion.div
                key={recipe._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col rounded-2xl overflow-hidden group transition-all duration-300"
                style={{
                  background: "rgba(26,29,36,0.8)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  backdropFilter: "blur(12px)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(124,92,252,0.25)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                  (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                }}
              >
                {/* Card top strip */}
                <div className="h-1 w-full" style={{
                  background: `linear-gradient(90deg, #7c5cfc${Math.floor(0.5 * 255).toString(16)}, #4cc9f0${Math.floor(0.3 * 255).toString(16)})`
                }} />

                <div className="p-5 flex flex-col flex-1">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center"
                      style={{ background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>
                      <ChefHat className="h-4 w-4" style={{ color: "#9b7dff" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold leading-tight truncate mb-0.5"
                        style={{ color: "rgba(248,250,252,0.95)" }}>
                        {recipe.title || "Untitled Recipe"}
                      </h3>
                      {recipe.createdAt && (
                        <div className="flex items-center gap-1" style={{ color: "rgba(100,116,139,0.6)" }}>
                          <Clock className="h-2.5 w-2.5" />
                          <span className="text-xs">{new Date(recipe.createdAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="flex-1 mb-4 relative overflow-hidden max-h-24">
                    <p className="text-xs leading-relaxed line-clamp-4" style={{ color: "rgba(100,116,139,0.75)" }}>
                      {recipe.fullText?.replace(/[#*`]/g, "").substring(0, 180)}...
                    </p>
                    <div className="absolute bottom-0 left-0 right-0 h-6"
                      style={{ background: "linear-gradient(to top, rgba(26,29,36,0.95), transparent)" }} />
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                    {/* View / Edit button */}
                    <Dialog
                      open={editingRecipe?._id === recipe._id}
                      onOpenChange={(open) => !open && setEditingRecipe(null)}
                    >
                      <DialogTrigger asChild>
                        <button
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all"
                          style={{
                            background: "rgba(124,92,252,0.08)",
                            border: "1px solid rgba(124,92,252,0.18)",
                            color: "rgba(166,140,255,0.9)",
                          }}
                          onClick={() => setEditingRecipe({ ...recipe })}
                          onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.15)"}
                          onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.background = "rgba(124,92,252,0.08)"}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Edit / View
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl h-[85vh] flex flex-col"
                        style={{ background: "rgba(15,18,25,0.98)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(24px)" }}>
                        <DialogHeader>
                          <DialogTitle style={{ color: "rgba(248,250,252,0.95)" }}>Edit Recipe</DialogTitle>
                        </DialogHeader>
                        <div className="flex-1 overflow-y-auto space-y-4 py-4 pr-2">
                          <div className="space-y-1.5">
                            <label className="text-xs font-medium" style={{ color: "rgba(100,116,139,0.9)" }}>Title</label>
                            <Input
                              value={editingRecipe?.title || ""}
                              onChange={(e) => setEditingRecipe({ ...editingRecipe, title: e.target.value })}
                              style={{ background: "rgba(26,29,36,0.9)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(248,250,252,0.9)" }}
                            />
                          </div>
                          <div className="space-y-1.5 flex flex-col flex-1">
                            <label className="text-xs font-medium" style={{ color: "rgba(100,116,139,0.9)" }}>Recipe Content (Markdown)</label>
                            <textarea
                              className="flex-1 min-h-[300px] w-full rounded-xl px-4 py-3 text-sm font-mono outline-none resize-none"
                              style={{
                                background: "rgba(26,29,36,0.9)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                color: "rgba(248,250,252,0.85)",
                              }}
                              value={editingRecipe?.fullText || ""}
                              onChange={(e) => setEditingRecipe({ ...editingRecipe, fullText: e.target.value })}
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button variant="outline" onClick={() => setEditingRecipe(null)}
                            style={{ borderColor: "rgba(255,255,255,0.1)", color: "rgba(148,163,184,0.9)" }}>
                            Cancel
                          </Button>
                          <Button onClick={saveEdit}
                            style={{ background: "rgba(124,92,252,0.9)", color: "#fff" }}>
                            Save Changes
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    {/* Delete button */}
                    {deleteConfirm === recipe._id ? (
                      <div className="flex gap-1">
                        <button
                          className="rounded-lg px-2 py-1.5 text-xs font-medium transition-all"
                          style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171" }}
                          onClick={() => deleteRecipe(recipe._id)}
                        >
                          Confirm
                        </button>
                        <button
                          className="rounded-lg px-2 py-1.5 text-xs font-medium"
                          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(148,163,184,0.7)" }}
                          onClick={() => setDeleteConfirm(null)}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        className="rounded-lg px-3 py-1.5 transition-all"
                        style={{ background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)", color: "rgba(248,113,113,0.7)" }}
                        onClick={() => setDeleteConfirm(recipe._id)}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.15)";
                          (e.currentTarget as HTMLElement).style.color = "#f87171";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.07)";
                          (e.currentTarget as HTMLElement).style.color = "rgba(248,113,113,0.7)";
                        }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
