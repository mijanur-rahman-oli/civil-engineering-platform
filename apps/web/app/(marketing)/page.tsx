import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Building2, CheckCircle, ChevronRight, Globe, HardHat, Shield, Users, Zap } from "lucide-react";
import { ProjectCard } from "@/components/features/projects/ProjectCard";
import { db } from "@/lib/db";

async function getFeaturedProjects() {
  return db.project.findMany({
    where: { status: "PUBLISHED", featured: true },
    take: 3,
    orderBy: { publishedAt: "desc" },
    include: {
      coverImage: { select: { url: true, alt: true, width: true, height: true } },
      tags: { include: { tag: true } },
    },
  });
}

async function getStats() {
  const [projects, leads] = await Promise.all([
    db.project.count({ where: { status: "PUBLISHED" } }),
    db.lead.count(),
  ]);
  return { projects, leads };
}

const services = [
  { icon: Building2, title: "Structural Engineering", desc: "Advanced structural analysis and design for buildings, bridges, and infrastructure of all scales." },
  { icon: Globe, title: "Civil Infrastructure", desc: "Comprehensive highway, road, and transportation infrastructure planning and construction management." },
  { icon: Zap, title: "Water & Environmental", desc: "Sustainable water systems, treatment plants, and environmental engineering solutions." },
  { icon: Shield, title: "Seismic & Safety", desc: "Seismic risk assessment, retrofitting design, and structural safety evaluation services." },
  { icon: HardHat, title: "Construction Management", desc: "Full-service project management from concept through commissioning and closeout." },
  { icon: Award, title: "Forensic Engineering", desc: "Expert investigation of structural failures, accidents, and insurance claims analysis." },
];

const stats = [
  { value: "30+", label: "Years Experience" },
  { value: "500+", label: "Projects Completed" },
  { value: "120+", label: "Expert Engineers" },
  { value: "$8B+", label: "Project Value Delivered" },
];

const clients = ["US Army Corps", "CalTrans", "FHWA", "NYC DOT", "Port Authority", "Metro Transit"];

export default async function HomePage() {
  const [featuredProjects] = await Promise.allSettled([getFeaturedProjects()]);
  const projects = featuredProjects.status === "fulfilled" ? featuredProjects.value : [];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        </div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

        <div className="container relative z-10 py-24">
          <div className="max-w-4xl">
            <Badge className="mb-6 bg-amber-500/20 text-amber-300 border-amber-500/30 text-sm px-4 py-1.5">
              Trusted by 200+ Public & Private Clients
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 animate-in stagger-1">
              Engineering the
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600"> Infrastructure</span>
              <br />of Tomorrow
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed animate-in stagger-2">
              StructurePro delivers world-class civil and structural engineering services. From iconic bridges to critical water systems, we build infrastructure that lasts generations.
            </p>
            <div className="flex flex-wrap gap-4 animate-in stagger-3">
              <Button size="lg" asChild className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8">
                <Link href="/projects">View Our Projects <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="border-white/30 text-white hover:bg-white/10 px-8">
                <Link href="/contact">Get a Consultation</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* Stats Bar */}
      <section className="bg-primary text-primary-foreground py-12">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-amber-400 mb-1">{stat.value}</div>
                <div className="text-sm text-primary-foreground/70 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 text-primary border-primary/30">Our Expertise</Badge>
            <h2 className="text-4xl font-bold mb-4">Comprehensive Engineering Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From initial feasibility studies to final commissioning, we provide end-to-end engineering solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <Card key={service.title} className="group hover:shadow-lg transition-all duration-300 border-border/50">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                  <Link href="/services" className="inline-flex items-center text-sm text-primary font-medium mt-4 hover:gap-2 transition-all gap-1">
                    Learn more <ChevronRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      {projects.length > 0 && (
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="flex items-end justify-between mb-12">
              <div>
                <Badge variant="outline" className="mb-4 text-primary border-primary/30">Portfolio</Badge>
                <h2 className="text-4xl font-bold">Featured Projects</h2>
              </div>
              <Button variant="outline" asChild>
                <Link href="/projects">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <ProjectCard key={project.id} project={project as any} featured={i === 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="outline" className="mb-4 text-primary border-primary/30">Why StructurePro</Badge>
              <h2 className="text-4xl font-bold mb-6">Engineering Excellence Since 1994</h2>
              <p className="text-muted-foreground text-lg mb-8">
                For three decades, we've combined technical mastery with innovative thinking to deliver infrastructure that defines communities and stands the test of time.
              </p>
              <div className="space-y-4">
                {[
                  "Licensed Professional Engineers in all 50 states",
                  "ISO 9001:2015 certified quality management system",
                  "Zero safety incidents on major projects in last 5 years",
                  "In-house BIM, GIS, and advanced modeling capabilities",
                  "24/7 emergency structural assessment response team",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="mt-8">
                <Link href="/about">Our Story <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center overflow-hidden">
                <div className="grid grid-cols-2 gap-4 p-8">
                  {[
                    { num: "500+", sub: "Projects Delivered" },
                    { num: "98%", sub: "Client Satisfaction" },
                    { num: "30+", sub: "Years in Business" },
                    { num: "0", sub: "Safety Incidents" },
                  ].map((item) => (
                    <div key={item.sub} className="bg-background rounded-xl p-6 shadow-sm text-center">
                      <div className="text-3xl font-bold text-primary mb-1">{item.num}</div>
                      <div className="text-xs text-muted-foreground">{item.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-16 border-y bg-muted/30">
        <div className="container">
          <p className="text-center text-sm text-muted-foreground uppercase tracking-widest mb-8">Trusted by leading organizations</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {clients.map((client) => (
              <div key={client} className="text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto mb-8">
            Our team of expert engineers is ready to bring your infrastructure vision to life. Contact us today for a free consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-semibold px-8" asChild>
              <Link href="/contact">Start a Conversation <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" asChild>
              <Link href="/projects">View Portfolio</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
