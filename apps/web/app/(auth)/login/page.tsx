import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/features/auth/LoginForm";
import { Building2 } from "lucide-react";

export const metadata: Metadata = { title: "Sign In", description: "Sign in to your StructurePro admin account." };

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary mb-2">
            <Building2 className="h-8 w-8" />
            StructurePro
          </Link>
          <h1 className="text-2xl font-bold mt-4">Welcome Back</h1>
          <p className="text-muted-foreground text-sm mt-1">Sign in to your admin account</p>
        </div>
        <LoginForm />
        <p className="text-center text-sm text-muted-foreground mt-6">
          <Link href="/forgot-password" className="hover:text-primary transition-colors">Forgot your password?</Link>
        </p>
      </div>
    </div>
  );
}
