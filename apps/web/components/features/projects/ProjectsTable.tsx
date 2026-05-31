"use client";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Eye, MoreHorizontal } from "lucide-react";
import { format } from "date-fns";

interface Project {
  id: string;
  title: string;
  category: string;
  status: string;
  featured: boolean;
  location?: string | null;
  createdAt: Date;
  createdBy: { name: string };
}

export function ProjectsTable({ projects }: { projects: Project[] }) {
  const statusColors: Record<string, string> = {
    PUBLISHED: "bg-green-100 text-green-700 border-green-200",
    DRAFT: "bg-yellow-100 text-yellow-700 border-yellow-200",
    ARCHIVED: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <div className="rounded-lg border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="w-24">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {projects.map((p) => (
            <TableRow key={p.id}>
              <TableCell>
                <div className="font-medium">{p.title}</div>
                {p.featured && <Badge variant="secondary" className="text-xs mt-1">Featured</Badge>}
              </TableCell>
              <TableCell><Badge variant="outline">{p.category.charAt(0) + p.category.slice(1).toLowerCase()}</Badge></TableCell>
              <TableCell>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[p.status] ?? ""}`}>
                  {p.status}
                </span>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{p.createdBy.name}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{format(new Date(p.createdAt), "MMM d, yyyy")}</TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                    <Link href={`/projects/${p.id}`} target="_blank" aria-label="View"><Eye className="h-4 w-4" /></Link>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                    <Link href={`/dashboard/projects/${p.id}/edit`} aria-label="Edit"><Edit className="h-4 w-4" /></Link>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {projects.length === 0 && (
            <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">No projects yet. Create your first one.</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
