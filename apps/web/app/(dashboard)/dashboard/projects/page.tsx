import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Plus } from "lucide-react";
import { ProjectsTable } from "@/components/features/projects/ProjectsTable";

export default async function AdminProjectsPage() {
  const projects = await db.project.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      createdBy: { select: { name: true } },
      coverImage: { select: { url: true } },
      _count: { select: { gallery: true, tags: true } },
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-muted-foreground text-sm">{projects.length} total projects</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/projects/new"><Plus className="mr-2 h-4 w-4" />New Project</Link>
        </Button>
      </div>
      <ProjectsTable projects={projects as any} />
    </div>
  );
}
