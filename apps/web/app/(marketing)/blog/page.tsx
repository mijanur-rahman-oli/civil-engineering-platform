import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { db } from "@/lib/db";
import { Calendar, Clock, User } from "lucide-react";
import { format } from "date-fns";

export const metadata: Metadata = {
  title: "Blog",
  description: "Engineering insights, project spotlights, and industry analysis from the StructurePro team.",
};

export default async function BlogPage() {
  const posts = await db.post.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    include: {
      author: { select: { name: true } },
      coverImage: { select: { url: true, alt: true } },
      tags: { include: { tag: true } },
    },
  });

  const [featured, ...rest] = posts;

  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">Insights</Badge>
          <h1 className="text-5xl font-bold mb-4">Engineering Blog</h1>
          <p className="text-xl text-muted-foreground">Thought leadership, project spotlights, and industry analysis from our expert team.</p>
        </div>

        {featured && (
          <Link href={`/blog/${featured.slug}`} className="block mb-12 group">
            <Card className="overflow-hidden border-border/50 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2">
                  <div className="bg-primary/5 aspect-video md:aspect-auto flex items-center justify-center">
                    <div className="text-8xl opacity-10">📰</div>
                  </div>
                  <div className="p-8 flex flex-col justify-center">
                    <Badge className="w-fit mb-4 bg-amber-500/20 text-amber-700 border-amber-500/30">Featured</Badge>
                    <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{featured.title}</h2>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{featured.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><User className="h-3 w-3" />{featured.author.name}</span>
                      {featured.publishedAt && <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{format(new Date(featured.publishedAt), "MMM d, yyyy")}</span>}
                      {featured.readingTime && <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{featured.readingTime} min read</span>}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="group">
              <Card className="h-full border-border/50 hover:shadow-lg transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {post.tags.slice(0, 2).map(({ tag }) => (
                      <Badge key={tag.id} variant="secondary" className="text-xs">{tag.name}</Badge>
                    ))}
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-auto">
                    <span>{post.author.name}</span>
                    <span>·</span>
                    {post.readingTime && <span>{post.readingTime} min</span>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-24 text-muted-foreground">No posts published yet.</div>
        )}
      </div>
    </div>
  );
}
