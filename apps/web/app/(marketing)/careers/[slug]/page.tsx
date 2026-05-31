import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Briefcase, DollarSign, MapPin, Wifi } from "lucide-react";
import { JobApplicationForm } from "@/components/features/careers/JobApplicationForm";

export async function generateStaticParams() {
  const jobs = await db.jobPosting.findMany({ where: { isActive: true }, select: { id: true } });
  return jobs.map((j) => ({ slug: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = await db.jobPosting.findUnique({ where: { id: slug, isActive: true } });
  if (!job) return { title: "Job Not Found" };
  return {
    title: `${job.title} — Careers`,
    description: `Apply for ${job.title} at StructurePro Engineering in ${job.location}.`,
  };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = await db.jobPosting.findUnique({ where: { id: slug, isActive: true } });
  if (!job) notFound();

  return (
    <div className="py-16">
      <div className="container">
        <Button variant="ghost" asChild className="mb-8 -ml-2">
          <Link href="/careers"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Careers</Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{job.department}</Badge>
              <Badge variant="outline">{job.type}</Badge>
              {job.remote && (
                <Badge className="bg-green-500/10 text-green-700 border-green-500/30">
                  <Wifi className="h-3 w-3 mr-1" />Remote Available
                </Badge>
              )}
            </div>
            <h1 className="text-4xl font-bold mb-4">{job.title}</h1>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{job.location}</span>
              <span className="flex items-center gap-2"><Briefcase className="h-4 w-4" />{job.type}</span>
              {job.salaryMin && job.salaryMax && (
                <span className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4" />${job.salaryMin.toLocaleString()} – ${job.salaryMax.toLocaleString()}
                </span>
              )}
            </div>

            <div className="prose prose-slate max-w-none mb-10">
              <h2 className="text-2xl font-bold mb-4">About the Role</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">{job.description}</p>
              <h2 className="text-2xl font-bold mb-4">Requirements</h2>
              <p className="text-muted-foreground leading-relaxed">{job.requirements}</p>
            </div>

            <div className="border-t pt-10">
              <h2 className="text-2xl font-bold mb-6">Apply for This Position</h2>
              <JobApplicationForm jobId={job.id} jobTitle={job.title} />
            </div>
          </div>

          <div className="space-y-6">
            <div className="border rounded-xl p-6">
              <h3 className="font-semibold mb-4">Position Overview</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Department</span><span>{job.department}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span>{job.location}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Type</span><span className="capitalize">{job.type}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Remote</span><span>{job.remote ? "Yes" : "No"}</span></div>
                {job.closingDate && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Deadline</span>
                    <span>{new Date(job.closingDate).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6">
              <h3 className="font-semibold mb-2">Questions?</h3>
              <p className="text-sm text-primary-foreground/70 mb-3">Contact our HR team for details.</p>
              <p className="text-amber-400 font-medium text-sm">careers@structurepro.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
