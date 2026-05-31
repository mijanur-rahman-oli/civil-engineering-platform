import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Building2, Globe, HardHat, Shield, Users, Zap, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: "Comprehensive civil and structural engineering services including structural design, geotechnical engineering, water systems, and construction management.",
};

const services = [
  {
    icon: Building2,
    title: "Structural Engineering",
    desc: "Advanced structural analysis, design, and peer review for all building types and infrastructure.",
    features: ["Building structural design", "Bridge engineering", "Seismic analysis & retrofit", "Foundation design", "Structural inspections", "Peer review services"],
  },
  {
    icon: Globe,
    title: "Civil Infrastructure",
    desc: "Comprehensive planning, design, and management of transportation and civil infrastructure systems.",
    features: ["Highway & road design", "Traffic engineering", "Land development", "Drainage & stormwater", "Site civil engineering", "Permitting & entitlement"],
  },
  {
    icon: Zap,
    title: "Water & Environmental",
    desc: "Sustainable water resources engineering and environmental impact solutions.",
    features: ["Water treatment plants", "Wastewater systems", "Stormwater management", "Environmental compliance", "Flood control", "Water reuse systems"],
  },
  {
    icon: Shield,
    title: "Seismic Engineering",
    desc: "Comprehensive seismic risk assessment, design, and retrofitting for existing and new structures.",
    features: ["Seismic hazard analysis", "Performance-based design", "Retrofit design", "Vulnerability assessment", "Ground motion analysis", "Emergency response planning"],
  },
  {
    icon: HardHat,
    title: "Construction Management",
    desc: "Full-service construction oversight from bidding through project closeout.",
    features: ["Construction administration", "Cost estimating", "Schedule management", "Quality control", "Safety oversight", "Contractor coordination"],
  },
  {
    icon: Users,
    title: "Program Management",
    desc: "Strategic oversight of large, multi-project capital improvement programs.",
    features: ["Program planning", "Budget management", "Stakeholder coordination", "Reporting & metrics", "Risk management", "Agency coordination"],
  },
];

export default function ServicesPage() {
  return (
    <div className="py-16">
      <div className="container">
        <div className="max-w-3xl mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">What We Do</Badge>
          <h1 className="text-5xl font-bold mb-6">Engineering Services</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            From concept to completion, we deliver integrated engineering solutions that address your most challenging infrastructure needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((svc) => (
            <Card key={svc.title} className="border-border/50 h-full">
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <svc.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{svc.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm mb-4">{svc.desc}</p>
                <ul className="space-y-2">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-primary text-primary-foreground rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-bold mb-4">Need a Custom Solution?</h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">
            Every project is unique. Contact our team to discuss your specific requirements and how we can help.
          </p>
          <Button className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8" asChild>
            <Link href="/contact">Request a Proposal <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
