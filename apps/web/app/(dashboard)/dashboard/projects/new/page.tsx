import { ProjectForm } from "@/components/features/projects/ProjectForm";

export default function NewProjectPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold">New Project</h1>
        <p className="text-muted-foreground text-sm">Create a new portfolio project</p>
      </div>
      <ProjectForm />
    </div>
  );
}
