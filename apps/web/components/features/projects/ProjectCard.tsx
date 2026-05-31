import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectListItem {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  location?: string | null;
  endDate?: Date | null;
  coverImage?: { url: string; alt?: string | null; width?: number | null; height?: number | null } | null;
  tags: { tag: { id: string; name: string } }[];
}

interface Props { project: ProjectListItem; featured?: boolean; className?: string }

export function ProjectCard({ project, featured, className }: Props) {
  return (
    <Card className={cn("group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 bg-card", featured && "md:col-span-2", className)}>
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative overflow-hidden aspect-video bg-muted">
          {project.coverImage ? (
            <Image
              src={project.coverImage.url}
              alt={project.coverImage.alt ?? project.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={featured}
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <span className="text-4xl opacity-30">🏗️</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <Badge className="absolute top-3 left-3 bg-amber-500 text-slate-900 border-0 font-semibold">
            {project.category.charAt(0) + project.category.slice(1).toLowerCase()}
          </Badge>
        </div>
        <CardContent className="p-5">
          <h3 className="font-semibold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {project.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-4">{project.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            {project.location && (
              <span className="flex items-center gap-1"><MapPin className="h-3 w-3" aria-hidden />{project.location}</span>
            )}
            {project.endDate && (
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" aria-hidden />{new Date(project.endDate).getFullYear()}</span>
            )}
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
