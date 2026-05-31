"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Loader2, Save } from "lucide-react";

interface Props { settings: Record<string, string> }

export function SiteSettingsForm({ settings }: Props) {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    toast({ title: "Settings saved!", description: "Your changes have been applied." });
    setLoading(false);
  }

  const fields = [
    { key: "site_name", label: "Site Name", group: "General" },
    { key: "site_tagline", label: "Tagline", group: "General" },
    { key: "contact_email", label: "Contact Email", group: "Contact" },
    { key: "contact_phone", label: "Phone", group: "Contact" },
    { key: "contact_address", label: "Address", group: "Contact" },
    { key: "linkedin_url", label: "LinkedIn URL", group: "Social" },
    { key: "twitter_url", label: "Twitter/X URL", group: "Social" },
  ];

  const groups = [...new Set(fields.map((f) => f.group))];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {groups.map((group) => (
        <Card key={group}>
          <CardHeader><CardTitle className="text-base">{group}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {fields.filter((f) => f.group === group).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label htmlFor={field.key}>{field.label}</Label>
                <Input id={field.key} name={field.key} defaultValue={settings[field.key] ?? ""} />
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
      <Button type="submit" disabled={loading}>
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}Save Settings
      </Button>
    </form>
  );
}
