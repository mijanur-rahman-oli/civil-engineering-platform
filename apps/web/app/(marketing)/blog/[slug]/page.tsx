import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { format } from "date-fns";

export async function generateStaticParams() {
  const posts = await db.post.findMany({ where: { status: "PUBLISHED" }, select: { slug: true } });
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.post.findUnique({ where: { slug } });
  if (!post) return { title: "Post Not Found" };
  return { title: post.metaTitle ?? post.title, description: post.metaDesc ?? post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await db.post.findUnique({
    where: { slug, status: "PUBLISHED" },
    include: { author: { select: { name: true } }, tags: { include: { tag: true } } },
  });

  if (!post) notFound();

  return (
    <article className="py-16">
      <div className="container max-w-4xl">
        <Button variant="ghost" asChild className="mb-8 -ml-2">
          <Link href="/blog"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog</Link>
        </Button>

        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map(({ tag }) => (
            <Badge key={tag.id} variant="outline">{tag.name}</Badge>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>
        <p className="text-xl text-muted-foreground mb-8">{post.excerpt}</p>

        <div className="flex items-center gap-6 text-sm text-muted-foreground pb-8 border-b mb-10">
          <span className="flex items-center gap-2"><User className="h-4 w-4" />{post.author.name}</span>
          {post.publishedAt && <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />{format(new Date(post.publishedAt), "MMMM d, yyyy")}</span>}
          {post.readingTime && <span className="flex items-center gap-2"><Clock className="h-4 w-4" />{post.readingTime} min read</span>}
        </div>

        <div className="prose prose-slate prose-lg max-w-none">
          {post.content.split("\n").map((para, i) => {
            if (para.startsWith("# ")) return <h1 key={i} className="text-3xl font-bold mt-8 mb-4">{para.slice(2)}</h1>;
            if (para.startsWith("## ")) return <h2 key={i} className="text-2xl font-bold mt-8 mb-4">{para.slice(3)}</h2>;
            if (para.startsWith("**")) return <p key={i} className="font-semibold mb-4">{para.replace(/\*\*/g, "")}</p>;
            if (para.trim()) return <p key={i} className="mb-4 leading-relaxed text-muted-foreground">{para}</p>;
            return null;
          })}
        </div>
      </div>
    </article>
  );
}
