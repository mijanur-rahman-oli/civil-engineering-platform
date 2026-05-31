import type { Metadata } from "next";
import { Suspense } from "react";
import { db } from "@/lib/db";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore our portfolio of landmark infrastructure projects spanning bridges, highways, water systems, and commercial buildings.",
};

const categories = ["ALL", "BRIDGE", "HIGHWAY", "BUILDING", "WATER", "TUNNEL", "RAILWAY", "ENVIRONMENTAL"];

async function getProjects(category?: string) {
  return db.project.findMany({
    where: {
      status: "PUBLISHED",
      ...(category && category !== "ALL" ? { category: category as any } : {}),
    },
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }],
    include: {
      coverImage: { select: { url: true, alt: true, width: true, height: true } },
      tags: { include: { tag: true } },
    },
  });
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const projects = await getProjects(category);

  return (
    <div className="py-16">
      <div className="container">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">Portfolio</Badge>
          <h1 className="text-5xl font-bold mb-4">Our Projects</h1>
          <p className="text-muted-foreground text-lg">
            Five decades of landmark infrastructure across the globe. From iconic bridges to critical water systems, our work defines communities.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={(!category && cat === "ALL") || category === cat ? "default" : "outline"}
              size="sm"
              asChild
            >
              <a href={cat === "ALL" ? "/projects" : `/projects?category=${cat}`}>
                {cat.charAt(0) + cat.slice(1).toLowerCase()}
              </a>
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project as any} featured={i === 0 && !category} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 text-muted-foreground">
            No projects found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
