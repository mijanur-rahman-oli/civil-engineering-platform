import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/features/auth/RegisterForm";
import { Building2 } from "lucide-react";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-2xl text-primary">
            <Building2 className="h-8 w-8" />
            StructurePro
          </Link>
          <h1 className="text-2xl font-bold mt-4">Create Account</h1>
        </div>
        <RegisterForm />
        <p className="text-center text-sm text-muted-foreground mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
