import { db } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { LeadsTable } from "@/components/features/leads/LeadsTable";

export default async function LeadsPage() {
  const leads = await db.lead.findMany({
    orderBy: { createdAt: "desc" },
    include: { assignedTo: { select: { name: true } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Leads</h1>
        <p className="text-muted-foreground text-sm">{leads.length} total leads</p>
      </div>
      <LeadsTable leads={leads as any} />
    </div>
  );
}
