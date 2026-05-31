import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, DollarSign, MapPin, User } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export async function generateStaticParams() {
  const projects = await db.project.findMany({
    where: { status: "PUBLISHED" },
    select: { slug: true },
  });
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await db.project.findUnique({ where: { slug } });
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.metaTitle ?? project.title,
    description: project.metaDesc ?? project.excerpt,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await db.project.findUnique({
    where: { slug, status: "PUBLISHED" },
    include: {
      tags: { include: { tag: true } },
      gallery: { include: { media: true }, orderBy: { order: "asc" } },
      features: true,
      coverImage: true,
      createdBy: { select: { name: true } },
    },
  });

  if (!project) notFound();

  return (
    <article className="py-16">
      <div className="container">
        <Button variant="ghost" asChild className="mb-8 -ml-2">
          <Link href="/projects"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects</Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            {project.coverImage && (
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-8">
                <Image
                  src={project.coverImage.url}
                  alt={project.coverImage.alt ?? project.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge>{project.category}</Badge>
              {project.tags.map(({ tag }) => (
                <Badge key={tag.id} variant="outline">{tag.name}</Badge>
              ))}
            </div>

            <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
            <p className="text-xl text-muted-foreground mb-8">{project.excerpt}</p>

            <div className="prose prose-slate max-w-none">
              <p className="text-base leading-relaxed">{project.description}</p>
            </div>

            {project.gallery.length > 0 && (
              <div className="mt-10">
                <h2 className="text-2xl font-bold mb-6">Project Gallery</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {project.gallery.map(({ media, id }) => (
                    <div key={id} className="aspect-square rounded-lg overflow-hidden">
                      <Image src={media.url} alt={media.alt ?? ""} width={300} height={300} className="object-cover w-full h-full" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="border rounded-xl p-6 space-y-4">
              <h3 className="font-semibold text-lg">Project Details</h3>
              {project.clientName && (
                <div className="flex items-center gap-3 text-sm">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <div><div className="text-muted-foreground text-xs">Client</div><div>{project.clientName}</div></div>
                </div>
              )}
              {project.location && (
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <div><div className="text-muted-foreground text-xs">Location</div><div>{project.location}</div></div>
                </div>
              )}
              {(project.startDate || project.endDate) && (
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-muted-foreground text-xs">Duration</div>
                    <div>
                      {project.startDate && new Date(project.startDate).getFullYear()}
                      {project.endDate && ` — ${new Date(project.endDate).getFullYear()}`}
                    </div>
                  </div>
                </div>
              )}
              {project.value && (
                <div className="flex items-center gap-3 text-sm">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <div className="text-muted-foreground text-xs">Project Value</div>
                    <div>${Number(project.value).toLocaleString()}</div>
                  </div>
                </div>
              )}
            </div>

            {project.features.length > 0 && (
              <div className="border rounded-xl p-6">
                <h3 className="font-semibold text-lg mb-4">Key Features</h3>
                <div className="space-y-3">
                  {project.features.map((f) => (
                    <div key={f.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{f.label}</span>
                      <span className="font-medium">{f.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-primary text-primary-foreground rounded-xl p-6">
              <h3 className="font-semibold text-lg mb-2">Similar Project?</h3>
              <p className="text-sm text-primary-foreground/70 mb-4">Tell us about your project and we'll provide a consultation.</p>
              <Button asChild className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
