import { getSession } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Bell, ExternalLink, LogOut } from "lucide-react";
import { LogoutButton } from "@/components/features/auth/LogoutButton";

export async function DashboardTopbar() {
  const session = await getSession();

  return (
    <header className="h-14 border-b bg-background flex items-center justify-between px-6 shrink-0">
      <div className="text-sm text-muted-foreground">
        Welcome back, <span className="font-medium text-foreground">{session?.name ?? "Admin"}</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/" target="_blank"><ExternalLink className="h-4 w-4 mr-1" />View Site</Link>
        </Button>
        <LogoutButton />
      </div>
    </header>
  );
}
