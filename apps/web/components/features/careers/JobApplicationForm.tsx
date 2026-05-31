"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { CheckCircle, Loader2, Send } from "lucide-react";

export function JobApplicationForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`/api/v1/careers/${jobId}/apply`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error?.message ?? "Application failed");
      setSubmitted(true);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <Card><CardContent className="p-8 text-center">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
        <h3 className="text-xl font-semibold mb-2">Application Submitted!</h3>
        <p className="text-muted-foreground">We'll review your application for <strong>{jobTitle}</strong> and be in touch within 5-7 business days.</p>
      </CardContent></Card>
    );
  }

  return (
    <Card><CardContent className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2"><Label htmlFor="firstName">First Name <span className="text-destructive">*</span></Label><Input id="firstName" name="firstName" required /></div>
          <div className="space-y-2"><Label htmlFor="lastName">Last Name <span className="text-destructive">*</span></Label><Input id="lastName" name="lastName" required /></div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2"><Label htmlFor="email">Email <span className="text-destructive">*</span></Label><Input id="email" name="email" type="email" required /></div>
          <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" name="phone" type="tel" /></div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2"><Label htmlFor="linkedinUrl">LinkedIn Profile</Label><Input id="linkedinUrl" name="linkedinUrl" type="url" placeholder="https://linkedin.com/in/..." /></div>
          <div className="space-y-2"><Label htmlFor="portfolioUrl">Portfolio / Website</Label><Input id="portfolioUrl" name="portfolioUrl" type="url" placeholder="https://..." /></div>
        </div>
        <div className="space-y-2"><Label htmlFor="coverLetter">Cover Letter</Label><Textarea id="coverLetter" name="coverLetter" rows={5} placeholder="Tell us why you're the right fit for this role..." /></div>
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}Submit Application
        </Button>
      </form>
    </CardContent></Card>
  );
}
