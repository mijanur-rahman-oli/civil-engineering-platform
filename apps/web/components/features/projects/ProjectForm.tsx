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

const categories = ["BRIDGE", "HIGHWAY", "BUILDING", "WATER", "TUNNEL", "RAILWAY", "ENVIRONMENTAL", "OTHER"];
const statuses = ["DRAFT", "PUBLISHED", "ARCHIVED"];

interface ProjectFormProps {
  project?: {
    id: string;
    title: string;
    excerpt: string;
    description: string;
    category: string;
    status: string;
    featured: boolean;
    clientName?: string | null;
    location?: string | null;
    metaTitle?: string | null;
    metaDesc?: string | null;
  };
}

export function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const url = project ? `/api/v1/projects/${project.id}` : "/api/v1/projects";
      const method = project ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();

      if (!res.ok) throw new Error(json.error?.message ?? "Something went wrong");

      toast({ title: project ? "Project updated!" : "Project created!", description: "Your changes have been saved." });
      router.push("/dashboard/projects");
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
        <CardHeader><CardTitle>Project Details</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title <span className="text-destructive">*</span></Label>
              <Input id="title" name="title" defaultValue={project?.title} required placeholder="Golden Gate Bridge Renovation" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category <span className="text-destructive">*</span></Label>
              <Select name="category" defaultValue={project?.category ?? "BUILDING"}>
                <SelectTrigger id="category"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => <SelectItem key={c} value={c}>{c.charAt(0) + c.slice(1).toLowerCase()}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt <span className="text-destructive">*</span></Label>
            <Textarea id="excerpt" name="excerpt" defaultValue={project?.excerpt} required rows={2} placeholder="Brief description of the project..." />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description <span className="text-destructive">*</span></Label>
            <Textarea id="description" name="description" defaultValue={project?.description} required rows={6} placeholder="Detailed project description..." />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="clientName">Client Name</Label>
              <Input id="clientName" name="clientName" defaultValue={project?.clientName ?? ""} placeholder="Client or organization" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" defaultValue={project?.location ?? ""} placeholder="City, State or Country" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Publication</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select name="status" defaultValue={project?.status ?? "DRAFT"}>
                <SelectTrigger id="status"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {statuses.map((s) => <SelectItem key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>SEO</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title <span className="text-muted-foreground text-xs">(max 60 chars)</span></Label>
            <Input id="metaTitle" name="metaTitle" defaultValue={project?.metaTitle ?? ""} maxLength={60} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaDesc">Meta Description <span className="text-muted-foreground text-xs">(max 160 chars)</span></Label>
            <Textarea id="metaDesc" name="metaDesc" defaultValue={project?.metaDesc ?? ""} maxLength={160} rows={2} />
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={() => router.push("/dashboard/projects")}>Cancel</Button>
        <Button type="submit" disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          {project ? "Update Project" : "Create Project"}
        </Button>
      </div>
    </form>
  );
}
