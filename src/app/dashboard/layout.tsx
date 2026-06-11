import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "#f8f7ff" }}>
      <DashboardSidebar user={session.user ?? {}} />

      {/* Main content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Subtle ambient glow */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[600px] h-[500px]"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(108,71,255,0.04), transparent 65%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-[400px] h-[300px]"
            style={{
              background:
                "radial-gradient(ellipse at bottom left, rgba(59,189,232,0.03), transparent 65%)",
            }}
          />
        </div>
        {children}
      </main>
    </div>
  );
}
