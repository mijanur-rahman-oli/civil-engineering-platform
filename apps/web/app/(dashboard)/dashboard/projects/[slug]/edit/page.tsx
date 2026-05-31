import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/features/projects/ProjectForm";

export default async function EditProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await db.project.findUnique({
    where: { id: slug },
    include: { tags: { include: { tag: true } }, features: true },
  });
  if (!project) notFound();
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">Edit Project</h1>
        <p className="text-muted-foreground text-sm">{project.title}</p>
      </div>
      <ProjectForm project={project as any} />
    </div>
  );
}
