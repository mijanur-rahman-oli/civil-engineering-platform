import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";
import { BlogPostsTable } from "@/components/features/blog/BlogPostsTable";

export default async function AdminBlogPage() {
  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } }, tags: { include: { tag: true } } },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Blog Posts</h1>
          <p className="text-muted-foreground text-sm">{posts.length} total posts</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/blog/new"><Plus className="mr-2 h-4 w-4" />New Post</Link>
        </Button>
      </div>
      <BlogPostsTable posts={posts as any} />
    </div>
  );
}
