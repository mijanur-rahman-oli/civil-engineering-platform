import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, MapPin, DollarSign, Wifi, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join StructurePro Engineering. Explore open positions in structural engineering, civil infrastructure, project management, and more.",
};

export default async function CareersPage() {
  const jobs = await db.jobPosting.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { applications: true } } },
  });

  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-3xl mb-12">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">Join Our Team</Badge>
          <h1 className="text-5xl font-bold mb-4">Careers at StructurePro</h1>
          <p className="text-xl text-muted-foreground">
            Build infrastructure that lasts generations. Work with the industry's best engineers on projects that matter.
          </p>
        </div>

        {/* Culture */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { title: "Growth & Learning", desc: "Annual training budget, conference attendance, and tuition reimbursement for continuing education." },
            { title: "Meaningful Work", desc: "Every project you touch improves communities. Your work genuinely matters." },
            { title: "Competitive Benefits", desc: "Top-tier compensation, health coverage, 401k matching, and flexible schedules." },
          ].map((item) => (
            <Card key={item.title} className="border-border/50">
              <CardContent className="p-6">
                <CheckCircle className="h-6 w-6 text-green-500 mb-3" />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="text-3xl font-bold mb-8">Open Positions</h2>

        {jobs.length > 0 ? (
          <div className="space-y-4">
            {jobs.map((job) => (
              <Card key={job.id} className="border-border/50 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap gap-2 mb-2">
                        <Badge variant="secondary">{job.department}</Badge>
                        <Badge variant="outline">{job.type}</Badge>
                        {job.remote && (
                          <Badge className="bg-green-500/10 text-green-700 border-green-500/30">
                            <Wifi className="h-3 w-3 mr-1" />Remote
                          </Badge>
                        )}
                      </div>
                      <h3 className="text-xl font-semibold mb-1">{job.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
                        {job.salaryMin && job.salaryMax && (
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            ${(job.salaryMin / 1000).toFixed(0)}K – ${(job.salaryMax / 1000).toFixed(0)}K
                          </span>
                        )}
                      </div>
                    </div>
                    <Button asChild>
                      <Link href={`/careers/${job.id}`}>Apply Now</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">
            No open positions at this time. Check back soon!
          </div>
        )}
      </div>
    </div>
  );
}
