import { db } from "@/lib/db";
import { SiteSettingsForm } from "@/components/features/dashboard/SiteSettingsForm";

export default async function SettingsPage() {
  const settings = await db.siteSetting.findMany({ orderBy: { group: "asc" } });
  const settingsMap = Object.fromEntries(settings.map((s) => [s.key, s.value]));

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Site Settings</h1>
        <p className="text-muted-foreground text-sm">Manage your website configuration</p>
      </div>
      <SiteSettingsForm settings={settingsMap} />
    </div>
  );
}
