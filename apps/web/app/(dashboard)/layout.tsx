import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { DashboardSidebar } from "@/components/common/Sidebar/DashboardSidebar";
import { DashboardTopbar } from "@/components/common/Header/DashboardTopbar";
import type { Role } from "@prisma/client";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  // Middleware already guards this, but double-check server-side
  if (!session) redirect("/login");

  return (
    <div className="flex h-screen overflow-hidden bg-muted/30">
      <DashboardSidebar role={session.role as Role} />
      <div className="flex flex-col flex-1 overflow-hidden min-w-0">
        <DashboardTopbar />
        <main
          id="main-content"
          className="flex-1 overflow-y-auto p-6"
          aria-label="Dashboard main content"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
