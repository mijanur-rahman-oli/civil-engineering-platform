import { BlogPostForm } from "@/components/features/blog/BlogPostForm";

export default function NewBlogPostPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">New Blog Post</h1>
        <p className="text-muted-foreground text-sm">Create a new article for your engineering blog</p>
      </div>
      <BlogPostForm />
    </div>
  );
}
