import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/features/auth/ForgotPasswordForm";
import { Building2 } from "lucide-react";

export const metadata: Metadata = { title: "Forgot Password" };

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary">
            <Building2 className="h-8 w-8" />
            StructurePro
          </Link>
          <h1 className="text-2xl font-bold mt-4">Reset Password</h1>
          <p className="text-muted-foreground text-sm mt-1">Enter your email to receive reset instructions.</p>
        </div>
        <ForgotPasswordForm />
        <p className="text-center text-sm text-muted-foreground mt-4">
          <Link href="/login" className="text-primary hover:underline">Back to sign in</Link>
        </p>
      </div>
    </div>
  );
}
