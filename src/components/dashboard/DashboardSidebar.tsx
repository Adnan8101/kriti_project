"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat, BookOpen, MessageSquare, LayoutDashboard } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/chat", label: "Generate Recipe", icon: MessageSquare, exact: false },
  { href: "/dashboard/recipes", label: "My Recipes", icon: BookOpen, exact: false },
];

export function DashboardSidebar({
  user,
}: {
  user: { name?: string | null; email?: string | null };
}) {
  const pathname = usePathname();

  return (
    <aside
      className="w-60 hidden md:flex flex-col shrink-0"
      style={{
        background: "#ffffff",
        borderRight: "1px solid rgba(108,71,255,0.1)",
      }}
    >
      {/* Logo */}
      <div
        className="p-5 flex items-center gap-2.5"
        style={{ borderBottom: "1px solid rgba(108,71,255,0.08)" }}
      >
        <div
          className="flex h-7 w-7 items-center justify-center rounded-lg"
          style={{
            background: "linear-gradient(135deg, #6c47ff, #5535d4)",
            boxShadow: "0 4px 12px rgba(108,71,255,0.3)",
          }}
        >
          <ChefHat size={15} style={{ color: "#fff" }} />
        </div>
        <span className="text-sm font-semibold tracking-tight" style={{ color: "#1a1535" }}>
          Culina AI
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-nav-link flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
                isActive ? "active" : ""
              }`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className="p-3" style={{ borderTop: "1px solid rgba(108,71,255,0.08)" }}>
        <div
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
          style={{ background: "rgba(108,71,255,0.04)" }}
        >
          <div
            className="h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{
              background: "rgba(108,71,255,0.12)",
              border: "1px solid rgba(108,71,255,0.2)",
              color: "#6c47ff",
            }}
          >
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <div className="flex flex-col flex-1 overflow-hidden">
            <span className="text-xs font-medium truncate" style={{ color: "#1a1535" }}>
              {user.name || "User"}
            </span>
            <span className="text-xs truncate" style={{ color: "#6e6a8a" }}>
              {user.email || ""}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
