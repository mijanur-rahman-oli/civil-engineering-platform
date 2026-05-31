"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { CheckCircle, Loader2 } from "lucide-react";

export function ForgotPasswordForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setSent(true);
    setLoading(false);
  }

  if (sent) return (
    <Card><CardContent className="p-6 text-center">
      <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
      <h3 className="font-semibold mb-1">Check your email</h3>
      <p className="text-sm text-muted-foreground">If an account exists, you'll receive reset instructions shortly.</p>
    </CardContent></Card>
  );

  return (
    <Card><CardContent className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2"><Label htmlFor="email">Email Address</Label><Input id="email" name="email" type="email" required /></div>
        <Button type="submit" className="w-full" disabled={loading}>{loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Send Reset Link</Button>
      </form>
    </CardContent></Card>
  );
}
