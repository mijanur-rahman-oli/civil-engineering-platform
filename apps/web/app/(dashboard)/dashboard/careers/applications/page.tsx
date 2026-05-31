import { db } from "@/lib/db";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";

const statusColors: Record<string, string> = {
  RECEIVED: "bg-blue-100 text-blue-700",
  SCREENING: "bg-yellow-100 text-yellow-700",
  INTERVIEW: "bg-purple-100 text-purple-700",
  OFFER: "bg-orange-100 text-orange-700",
  HIRED: "bg-green-100 text-green-700",
  REJECTED: "bg-red-100 text-red-700",
};

export default async function ApplicationsPage() {
  const applications = await db.application.findMany({
    orderBy: { createdAt: "desc" },
    include: { job: { select: { title: true } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Applications</h1>
        <p className="text-muted-foreground text-sm">{applications.length} total applications</p>
      </div>
      <div className="space-y-3">
        {applications.map((app) => (
          <Card key={app.id} className="border-border/50">
            <CardContent className="p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">{app.firstName} {app.lastName}</div>
                  <div className="text-sm text-muted-foreground">{app.job.title} · {app.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[app.status] ?? ""}`}>{app.status}</span>
                  <span className="text-xs text-muted-foreground">{format(new Date(app.createdAt), "MMM d, yyyy")}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        {applications.length === 0 && <p className="text-center py-12 text-muted-foreground">No applications yet.</p>}
      </div>
    </div>
  );
}
