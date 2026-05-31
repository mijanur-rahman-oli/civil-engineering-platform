"use client";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye } from "lucide-react";
import { format } from "date-fns";

interface Lead {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  status: string;
  priority: string;
  source?: string | null;
  createdAt: Date;
  assignedTo?: { name: string } | null;
}

const statusColors: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-700",
  CONTACTED: "bg-yellow-100 text-yellow-700",
  QUALIFIED: "bg-green-100 text-green-700",
  PROPOSAL_SENT: "bg-purple-100 text-purple-700",
  NEGOTIATING: "bg-orange-100 text-orange-700",
  WON: "bg-emerald-100 text-emerald-700",
  LOST: "bg-red-100 text-red-700",
};

const priorityColors: Record<string, string> = {
  LOW: "bg-slate-100 text-slate-600",
  MEDIUM: "bg-blue-100 text-blue-600",
  HIGH: "bg-orange-100 text-orange-600",
  URGENT: "bg-red-100 text-red-600",
};

export function LeadsTable({ leads }: { leads: Lead[] }) {
  return (
    <div className="rounded-lg border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Contact</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Assigned To</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="w-16">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow key={lead.id}>
              <TableCell>
                <div className="font-medium">{lead.name}</div>
                <div className="text-xs text-muted-foreground">{lead.company ?? lead.email}</div>
              </TableCell>
              <TableCell>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[lead.status] ?? "bg-muted text-muted-foreground"}`}>
                  {lead.status.replace("_", " ")}
                </span>
              </TableCell>
              <TableCell>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priorityColors[lead.priority] ?? ""}`}>
                  {lead.priority}
                </span>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground capitalize">{lead.source ?? "—"}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{lead.assignedTo?.name ?? "Unassigned"}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{format(new Date(lead.createdAt), "MMM d, yyyy")}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                  <Link href={`/dashboard/leads/${lead.id}`}><Eye className="h-4 w-4" /></Link>
                </Button>
              </TableCell>
            </TableRow>
          ))}
          {leads.length === 0 && (
            <TableRow><TableCell colSpan={7} className="text-center py-12 text-muted-foreground">No leads yet. They'll appear here when someone contacts you.</TableCell></TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
