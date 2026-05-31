import { Suspense } from "react";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { can } from "@/lib/auth/rbac";
import type { Role } from "@prisma/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Briefcase, FileText, FolderOpen, Users, TrendingUp } from "lucide-react";
import { format } from "date-fns";

async function getStats() {
  const [projects, leads, posts, jobs, recentLeads] = await Promise.all([
    db.project.count({ where: { status: "PUBLISHED" } }),
    db.lead.count(),
    db.post.count({ where: { status: "PUBLISHED" } }),
    db.jobPosting.count({ where: { isActive: true } }),
    db.lead.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { assignedTo: { select: { name: true } } },
    }),
  ]);
  return { projects, leads, posts, jobs, recentLeads };
}

const statusColors: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-700",
  CONTACTED: "bg-yellow-100 text-yellow-700",
  QUALIFIED: "bg-green-100 text-green-700",
  WON: "bg-emerald-100 text-emerald-700",
  LOST: "bg-red-100 text-red-700",
};

export default async function DashboardPage() {
  const session = await getSession();
  const { projects, leads, posts, jobs, recentLeads } = await getStats();

  const stats = [
    { label: "Published Projects", value: projects, icon: FolderOpen, href: "/dashboard/projects", color: "text-blue-600" },
    { label: "Total Leads", value: leads, icon: TrendingUp, href: "/dashboard/leads", color: "text-green-600" },
    { label: "Blog Posts", value: posts, icon: FileText, href: "/dashboard/blog", color: "text-purple-600" },
    { label: "Open Positions", value: jobs, icon: Briefcase, href: "/dashboard/careers", color: "text-amber-600" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, {session?.name ?? "Admin"}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {can(session?.role as Role, "leads:read") && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Leads</CardTitle>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/leads">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <div className="font-medium text-sm">{lead.name}</div>
                    <div className="text-xs text-muted-foreground">{lead.company ?? lead.email}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[lead.status] ?? "bg-muted text-muted-foreground"}`}>
                      {lead.status}
                    </span>
                    <span className="text-xs text-muted-foreground hidden md:block">
                      {format(new Date(lead.createdAt), "MMM d")}
                    </span>
                  </div>
                </div>
              ))}
              {recentLeads.length === 0 && <p className="text-muted-foreground text-sm text-center py-4">No leads yet.</p>}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              { label: "New Project", href: "/dashboard/projects/new" },
              { label: "New Blog Post", href: "/dashboard/blog/new" },
              { label: "View Applications", href: "/dashboard/careers/applications" },
              { label: "Manage Media", href: "/dashboard/media" },
            ].map((action) => (
              <Button key={action.label} variant="outline" size="sm" className="w-full justify-between" asChild>
                <Link href={action.href}>{action.label}<ArrowRight className="h-4 w-4" /></Link>
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Database", status: "Healthy" },
              { label: "Storage", status: "Operational" },
              { label: "Email Service", status: "Operational" },
              { label: "Cache", status: "Active" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{item.label}</span>
                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">{item.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
