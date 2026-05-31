import Link from "next/link";
import { Building2, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Services: [
    { label: "Structural Engineering", href: "/services" },
    { label: "Civil Infrastructure", href: "/services" },
    { label: "Water & Environmental", href: "/services" },
    { label: "Seismic Engineering", href: "/services" },
    { label: "Construction Management", href: "/services" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <Building2 className="h-7 w-7 text-amber-500" />
              StructurePro
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Building tomorrow's infrastructure today. 30+ years of engineering excellence across bridges, highways, and water systems.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+14155550100" className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                +1 (415) 555-0100
              </a>
              <a href="mailto:info@structurepro.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                info@structurepro.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>123 Engineering Plaza<br />San Francisco, CA 94102</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact CTA */}
          <div>
            <h3 className="font-semibold text-white mb-4">Stay Connected</h3>
            <p className="text-sm text-slate-400 mb-4">Follow us for project updates and engineering insights.</p>
            <div className="flex gap-3">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="mailto:info@structurepro.com"
                className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-amber-500 transition-colors" aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-slate-800" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} StructurePro Engineering. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
