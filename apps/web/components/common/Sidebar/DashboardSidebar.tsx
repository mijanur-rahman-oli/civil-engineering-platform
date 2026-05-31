"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2, BarChart3, FolderOpen, Users, FileText,
  Briefcase, Settings, Image, TrendingUp, ChevronLeft, ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { can } from "@/lib/auth/rbac";
import type { Role } from "@prisma/client";
import { useState } from "react";

const navItems = [
  { icon: BarChart3,   label: "Dashboard", href: "/dashboard" },
  { icon: FolderOpen,  label: "Projects",  href: "/dashboard/projects", action: "projects:create" as const },
  { icon: TrendingUp,  label: "Leads",     href: "/dashboard/leads",    action: "leads:read"      as const },
  { icon: FileText,    label: "Blog",      href: "/dashboard/blog",     action: "posts:create"    as const },
  { icon: Briefcase,   label: "Careers",   href: "/dashboard/careers",  action: "careers:create"  as const },
  { icon: Image,       label: "Media",     href: "/dashboard/media",    action: "media:upload"    as const },
  { icon: Users,       label: "Users",     href: "/dashboard/users",    action: "users:create"    as const },
  { icon: Settings,    label: "Settings",  href: "/dashboard/settings", action: "settings:read"   as const },
];

export function DashboardSidebar({ role }: { role: Role }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const visibleItems = navItems.filter(
    (item) => !item.action || can(role, item.action)
  );

  function isActive(href: string) {
    // Exact match for the root /dashboard, prefix match for everything else
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <aside
      className={cn(
        "bg-slate-900 text-slate-300 flex flex-col transition-all duration-300 shrink-0",
        collapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo / collapse toggle */}
      <div
        className={cn(
          "h-14 flex items-center border-b border-slate-800 px-4",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && (
          <Link href="/" className="flex items-center gap-2 font-bold text-white text-sm">
            <Building2 className="h-6 w-6 text-amber-500 shrink-0" />
            StructurePro
          </Link>
        )}
        {collapsed && <Building2 className="h-6 w-6 text-amber-500" />}

        <button
          onClick={() => setCollapsed((c) => !c)}
          className="text-slate-500 hover:text-white p-1 rounded ml-1"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          suppressHydrationWarning
        >
          {collapsed
            ? <ChevronRight className="h-4 w-4" />
            : <ChevronLeft  className="h-4 w-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto" aria-label="Dashboard navigation">
        <ul className="space-y-1 px-2">
          {visibleItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-amber-500 text-slate-900"
                    : "text-slate-400 hover:text-white hover:bg-slate-800",
                  collapsed && "justify-center px-2"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!collapsed && item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 p-3">
        <Link
          href="/"
          target="_blank"
          className={cn(
            "flex items-center gap-2 text-xs text-slate-500 hover:text-white transition-colors px-2 py-1.5 rounded-md hover:bg-slate-800",
            collapsed && "justify-center"
          )}
        >
          <Building2 className="h-4 w-4 shrink-0" />
          {!collapsed && "View Website"}
        </Link>
      </div>
    </aside>
  );
}
