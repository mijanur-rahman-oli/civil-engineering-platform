import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/features/leads/ContactForm";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with StructurePro Engineering. Contact our team for project inquiries, consultations, and engineering services.",
};

const contactInfo = [
  { icon: MapPin, label: "Address", value: "123 Engineering Plaza\nSan Francisco, CA 94102" },
  { icon: Phone, label: "Phone", value: "+1 (415) 555-0100" },
  { icon: Mail, label: "Email", value: "info@structurepro.com" },
  { icon: Clock, label: "Office Hours", value: "Mon–Fri: 8:00 AM – 6:00 PM PST" },
];

export default function ContactPage() {
  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">Get In Touch</Badge>
          <h1 className="text-5xl font-bold mb-4">Start a Conversation</h1>
          <p className="text-xl text-muted-foreground">
            Tell us about your project and our team will get back to you within one business day.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-muted/30 rounded-xl p-6">
              <h2 className="font-semibold text-lg mb-6">Contact Information</h2>
              <div className="space-y-5">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wide mb-0.5">{info.label}</div>
                      <div className="text-sm whitespace-pre-line">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6">
              <h3 className="font-semibold mb-2">Emergency Structural Assessment</h3>
              <p className="text-sm text-primary-foreground/70 mb-3">
                24/7 emergency response for structural failures and urgent safety assessments.
              </p>
              <div className="font-bold text-amber-400">+1 (415) 555-0911</div>
            </div>

            <div className="border rounded-xl p-6">
              <h3 className="font-semibold mb-4">Office Locations</h3>
              <div className="space-y-3">
                {["San Francisco, CA (HQ)", "New York, NY", "Seattle, WA", "Austin, TX"].map((loc) => (
                  <div key={loc} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {loc}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
