import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Award, Globe, Shield, Users, Zap } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about StructurePro Engineering's history, mission, values, and the expert team driving infrastructure innovation.",
};

const team = [
  { name: "Dr. Robert Chambers, PE", role: "Chief Executive Officer", bio: "35 years of structural engineering excellence. Former ASCE president." },
  { name: "Elena Martinez, PE, PhD", role: "Chief Technical Officer", bio: "Seismic engineering expert. Published researcher and Stanford lecturer." },
  { name: "James Liu, PE", role: "Director of Infrastructure", bio: "Led $3B+ in highway and bridge programs across 15 states." },
  { name: "Sarah Thompson, LEED AP", role: "Director of Sustainability", bio: "Pioneer in green infrastructure and sustainable design practices." },
];

const values = [
  { icon: Shield, title: "Safety First", desc: "Zero-incident culture embedded in every project phase." },
  { icon: Award, title: "Technical Excellence", desc: "Continuous learning and innovation define our practice." },
  { icon: Users, title: "Client Partnership", desc: "Deep collaboration from concept to commissioning." },
  { icon: Globe, title: "Community Impact", desc: "Infrastructure that serves people for generations." },
];

const milestones = [
  { year: "1994", event: "Founded in San Francisco by Dr. Robert Chambers" },
  { year: "2000", event: "Completed first international project — Tokyo subway expansion" },
  { year: "2008", event: "Opened East Coast office, expanded to 80 engineers" },
  { year: "2015", event: "Awarded ENR Top 100 Structural Engineering Firm" },
  { year: "2019", event: "Launched sustainability division; ISO 14001 certified" },
  { year: "2024", event: "Surpassed $8B in total project value delivered" },
];

export default function AboutPage() {
  return (
    <div className="py-16">
      <div className="container">
        {/* Hero */}
        <div className="max-w-4xl mb-20">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">Our Story</Badge>
          <h1 className="text-5xl font-bold mb-6">30 Years Building Infrastructure That Matters</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            StructurePro Engineering was founded on a simple belief: that great engineering changes lives. Since 1994, we've turned that belief into 500+ completed projects across 30 countries.
          </p>
        </div>

        {/* Mission */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20 p-8 md:p-12 bg-muted/30 rounded-2xl">
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              To deliver engineering solutions of the highest technical quality while building lasting partnerships with our clients, contributing positively to the communities we serve, and pushing the boundaries of what's possible in civil engineering.
            </p>
            <Button asChild>
              <Link href="/contact">Work With Us <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To be the most trusted civil engineering firm in North America — recognized not just for technical excellence, but for our commitment to safety, sustainability, and the communities we help build.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <Card key={v.title} className="text-center border-border/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <v.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10">Our Journey</h2>
          <div className="space-y-6 relative before:absolute before:left-24 before:top-2 before:bottom-2 before:w-px before:bg-border">
            {milestones.map((m) => (
              <div key={m.year} className="flex gap-8">
                <div className="w-20 text-right font-bold text-primary shrink-0 pt-1">{m.year}</div>
                <div className="flex items-start gap-4 pt-1">
                  <div className="w-3 h-3 rounded-full bg-primary mt-1.5 shrink-0 ring-4 ring-background" />
                  <p className="text-muted-foreground">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-10">Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="border-border/50">
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 text-2xl font-bold text-primary">
                    {member.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-primary mb-2">{member.role}</p>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-10 text-center">
          <h2 className="text-3xl font-bold mb-4">Certifications & Accreditations</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {["ISO 9001:2015", "ISO 14001:2015", "OHSAS 18001", "LEED Certified", "ENR Top 100", "ASCE Member"].map(cert => (
              <Badge key={cert} className="bg-white/20 text-white border-white/30 px-4 py-2 text-sm">{cert}</Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
