import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <div className="text-center max-w-md">
        <Building2 className="h-16 w-16 text-muted-foreground/30 mx-auto mb-6" />
        <h1 className="text-8xl font-bold text-muted-foreground/20 mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex gap-3 justify-center">
          <Button asChild><Link href="/">Go Home</Link></Button>
          <Button variant="outline" asChild><Link href="/contact">Contact Us</Link></Button>
        </div>
      </div>
    </div>
  );
}
