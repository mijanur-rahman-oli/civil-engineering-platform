"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Save } from "lucide-react";

interface BlogPostFormProps {
  post?: { id: string; title: string; excerpt: string; content: string; status: string; featured: boolean; metaTitle?: string | null; metaDesc?: string | null };
}

export function BlogPostForm({ post }: BlogPostFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(post?.status ?? "DRAFT");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = { ...Object.fromEntries(formData.entries()), status };

    try {
      const url = post ? `/api/v1/blog/${(post as any).slug ?? post.id}` : "/api/v1/blog";
      const method = post ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message ?? "Something went wrong");
      toast({ title: post ? "Post updated!" : "Post created!" });
      router.push("/dashboard/blog");
      router.refresh();
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader><CardTitle>Post Content</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2"><Label htmlFor="title">Title <span className="text-destructive">*</span></Label><Input id="title" name="title" required defaultValue={post?.title} placeholder="Post title..." /></div>
          <div className="space-y-2"><Label htmlFor="excerpt">Excerpt <span className="text-destructive">*</span></Label><Textarea id="excerpt" name="excerpt" required rows={2} defaultValue={post?.excerpt} placeholder="Brief summary..." /></div>
          <div className="space-y-2"><Label htmlFor="content">Content (Markdown) <span className="text-destructive">*</span></Label><Textarea id="content" name="content" required rows={16} defaultValue={post?.content} placeholder="# Your post title&#10;&#10;Write your content in markdown..." className="font-mono text-sm" /></div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Publication</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label>Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["DRAFT", "PUBLISHED", "ARCHIVED"].map((s) => <SelectItem key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard/blog")}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}{post ? "Update Post" : "Create Post"}</Button>
      </div>
    </form>
  );
}
