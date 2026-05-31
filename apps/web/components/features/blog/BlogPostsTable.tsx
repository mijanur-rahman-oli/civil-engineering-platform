"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Edit, Eye } from "lucide-react";
import { format } from "date-fns";

interface Post { id: string; title: string; slug: string; status: string; featured: boolean; views: number; publishedAt?: Date | null; createdAt: Date; author: { name: string }; tags: { tag: { name: string } }[] }

const statusColors: Record<string, string> = {
  PUBLISHED: "bg-green-100 text-green-700",
  DRAFT: "bg-yellow-100 text-yellow-700",
  ARCHIVED: "bg-slate-100 text-slate-700",
  SCHEDULED: "bg-blue-100 text-blue-700",
};

export function BlogPostsTable({ posts }: { posts: Post[] }) {
  return (
    <div className="rounded-lg border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Author</TableHead>
            <TableHead>Views</TableHead>
            <TableHead>Published</TableHead>
            <TableHead className="w-24">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.map((post) => (
            <TableRow key={post.id}>
              <TableCell>
                <div className="font-medium">{post.title}</div>
                {post.featured && <Badge variant="secondary" className="text-xs mt-1">Featured</Badge>}
              </TableCell>
              <TableCell>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[post.status] ?? ""}`}>{post.status}</span>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">{post.author.name}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{post.views.toLocaleString()}</TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {post.publishedAt ? format(new Date(post.publishedAt), "MMM d, yyyy") : "—"}
              </TableCell>
              <TableCell>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                    <Link href={`/blog/${post.slug}`} target="_blank"><Eye className="h-4 w-4" /></Link>
                  </Button>
                  <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                    <Link href={`/dashboard/blog/${post.id}/edit`}><Edit className="h-4 w-4" /></Link>
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
          {posts.length === 0 && <TableRow><TableCell colSpan={6} className="text-center py-12 text-muted-foreground">No posts yet.</TableCell></TableRow>}
        </TableBody>
      </Table>
    </div>
  );
}
