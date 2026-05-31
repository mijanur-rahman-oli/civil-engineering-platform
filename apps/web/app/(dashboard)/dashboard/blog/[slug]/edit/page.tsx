import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { BlogPostForm } from "@/components/features/blog/BlogPostForm";

export default async function EditBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await db.post.findUnique({
    where: { id: slug },
    include: { tags: { include: { tag: true } } },
  });
  if (!post) notFound();
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Edit Post</h1>
        <p className="text-muted-foreground text-sm">{post.title}</p>
      </div>
      <BlogPostForm post={post as any} />
    </div>
  );
}
