import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowLeft, Calendar, Mail, Phone, Building2 } from "lucide-react";
import { format } from "date-fns";

export default async function LeadDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lead = await db.lead.findUnique({
    where: { id: slug },
    include: {
      assignedTo: { select: { name: true } },
      activities: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!lead) notFound();

  const priorityColors: Record<string, string> = {
    LOW: "bg-slate-100 text-slate-700",
    MEDIUM: "bg-blue-100 text-blue-700",
    HIGH: "bg-orange-100 text-orange-700",
    URGENT: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/dashboard/leads"><ArrowLeft className="mr-2 h-4 w-4" />Back to Leads</Link>
      </Button>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{lead.name}</CardTitle>
                  {lead.company && <p className="text-muted-foreground text-sm mt-1">{lead.company}</p>}
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityColors[lead.priority] ?? ""}`}>
                  {lead.priority}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 text-sm"><Mail className="h-4 w-4 text-muted-foreground" />{lead.email}</div>
              {lead.phone && <div className="flex items-center gap-3 text-sm"><Phone className="h-4 w-4 text-muted-foreground" />{lead.phone}</div>}
              {lead.projectType && <div className="flex items-center gap-3 text-sm"><Building2 className="h-4 w-4 text-muted-foreground" />{lead.projectType}</div>}
              <div className="pt-4 border-t">
                <h4 className="font-medium mb-2 text-sm">Message</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{lead.message}</p>
              </div>
              {lead.budget && <div className="text-sm"><span className="text-muted-foreground">Budget: </span>{lead.budget}</div>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">Activity Timeline</CardTitle></CardHeader>
            <CardContent>
              {lead.activities.length > 0 ? (
                <div className="space-y-4">
                  {lead.activities.map((a) => (
                    <div key={a.id} className="flex gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                      <div>
                        <div className="text-xs text-muted-foreground mb-1">
                          {format(new Date(a.createdAt), "MMM d, yyyy h:mm a")} · {a.type}
                        </div>
                        <p className="text-sm">{a.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No activity recorded yet.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">Lead Details</CardTitle></CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Status</span><Badge variant="outline">{lead.status}</Badge></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Priority</span><span>{lead.priority}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Source</span><span>{lead.source ?? "—"}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Assigned To</span><span>{lead.assignedTo?.name ?? "Unassigned"}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Created</span><span>{format(new Date(lead.createdAt), "MMM d, yyyy")}</span></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
