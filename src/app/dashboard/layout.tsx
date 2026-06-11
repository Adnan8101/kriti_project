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
    <div className="flex h-screen overflow-hidden" style={{ background: "#0a0b10" }}>
      <DashboardSidebar user={session.user ?? {}} />

      {/* Main content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Ambient background blobs */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 right-0 w-[500px] h-[400px]"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(124,92,252,0.05), transparent 65%)",
            }}
          />
          <div
            className="absolute bottom-0 left-0 w-[400px] h-[300px]"
            style={{
              background:
                "radial-gradient(ellipse at bottom left, rgba(76,201,240,0.03), transparent 65%)",
            }}
          />
        </div>

        {children}
      </main>
    </div>
  );
}
