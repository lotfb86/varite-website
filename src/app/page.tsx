import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Users,
  Globe,
  Shield,
  Brain,
  Database,
  Smartphone,
  Cpu,
  Server,
  Layers,
  Award,
  Building2,
  Calendar,
  TrendingUp,
  MapPin,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "VARITE | Enterprise Technology Consulting & IT Staffing — San Jose, CA",
  description:
    "VARITE delivers enterprise technology consulting, IT staffing, and offshore development to Fortune 1000 companies including Cisco, IBM, Oracle & GE. San Jose-based, globally delivered since 2000.",
};

const services = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Full-stack development across Java, Python, .NET, and modern frameworks. From concept to production.",
    href: "/services/technology-consulting",
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Neural networks, deep learning, and data analytics solutions driving intelligent automation.",
    href: "/services/technology-consulting",
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "SIEM, endpoint detection, vulnerability management, and secure development practices.",
    href: "/services/technology-consulting",
  },
  {
    icon: Users,
    title: "IT Staffing",
    description:
      "Permanent, contract, and contract-to-hire talent across technology, finance, and operations.",
    href: "/services/staffing-solutions",
  },
  {
    icon: Globe,
    title: "Virtual Teams",
    description:
      "Build and manage dedicated offshore development teams with our proven delivery model.",
    href: "/services/virtual-teams",
  },
  {
    icon: Database,
    title: "Data Services",
    description:
      "Data modeling, ETL, warehousing, and BigData ecosystems for enterprise intelligence.",
    href: "/services/technology-consulting",
  },
];

const stats = [
  { value: "25+", label: "Years of Experience", icon: Calendar },
  { value: "350+", label: "Consultants Worldwide", icon: Users },
  { value: "15+", label: "Fortune 1000 Clients", icon: Building2 },
  { value: "5", label: "Countries of Operation", icon: Globe },
];

const clients = [
  "Cisco", "Oracle", "IBM", "GE", "Accenture", "Fidelity", "NetApp",
  "Salesforce", "Citrix", "Schneider Electric", "Bio-Rad", "F5", "Brocade", "Nokia Siemens",
];

const techServices = [
  { icon: Code2, name: "Software Development" },
  { icon: Layers, name: "Software Design" },
  { icon: Brain, name: "AI & Machine Learning" },
  { icon: Shield, name: "Cybersecurity" },
  { icon: Server, name: "System Integration" },
  { icon: Database, name: "Data Services" },
  { icon: Smartphone, name: "Mobile Development" },
  { icon: Cpu, name: "Embedded Systems" },
];

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-bg-dark overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-brand-navy/40" />
          <svg className="absolute bottom-0 left-0 w-full h-64 text-brand-navy/10" viewBox="0 0 1440 256" fill="currentColor" preserveAspectRatio="none">
            <polygon points="0,256 720,0 1440,256" />
          </svg>
          <svg className="absolute top-0 right-0 w-96 h-96 text-brand-red/5" viewBox="0 0 400 400" fill="currentColor">
            <polygon points="400,0 400,400 0,400" />
          </svg>
          <div className="absolute inset-0 opacity-[0.03]" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-3xl">
            <AnimatedSection delay={0}>
              <div className="inline-flex items-center gap-2 rounded-full bg-brand-navy-light/20 border border-brand-navy-light/30 px-4 py-1.5 text-sm text-text-on-dark-muted mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse" />
                Trusted by Fortune 1000 companies since 2000
              </div>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Enterprise Technology{" "}
                <span className="text-brand-red">Consulting</span> &{" "}
                <span className="text-brand-red">Staffing</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="mt-6 text-xl text-text-on-dark-muted leading-relaxed max-w-2xl">
                From AI and cybersecurity to global staffing and offshore development — we deliver the technical talent and solutions that power the world&apos;s most demanding enterprises.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all duration-200 shadow-lg hover:shadow-xl">
                  Get a Consultation <ArrowRight className="h-5 w-5" />
                </Link>
                <Link href="/services" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-200">
                  Explore Our Services
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="mt-16 pt-8 border-t border-white/10">
                <p className="text-sm text-text-on-dark-muted mb-4 uppercase tracking-wider font-medium">Trusted by industry leaders</p>
                <div className="flex flex-wrap gap-x-8 gap-y-3">
                  {["Cisco", "IBM", "Oracle", "GE", "Accenture", "Fidelity"].map((name) => (
                    <span key={name} className="text-lg font-heading font-semibold text-white/40 hover:text-white/70 transition-colors">{name}</span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-bg-primary" style={{clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)"}} />
      </section>

      {/* STATS SECTION */}
      <section className="relative -mt-8 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-border text-center hover:shadow-xl transition-shadow">
                  <stat.icon className="h-8 w-8 text-brand-red mx-auto mb-3" />
                  <div className="font-heading text-4xl lg:text-5xl font-bold text-brand-navy">{stat.value}</div>
                  <div className="mt-1 text-sm text-text-muted font-medium">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">What We Do</p>
              <h2 className="mt-3 font-heading text-4xl lg:text-5xl font-bold text-text-primary">Technology Services Built for Enterprise Scale</h2>
              <p className="mt-4 text-lg text-text-secondary">Comprehensive technology consulting and staffing solutions spanning the full spectrum of modern enterprise needs.</p>
            </div>
          </AnimatedSection>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 80}>
                <Link href={service.href} className="group block h-full bg-white rounded-2xl p-8 border border-border hover:border-brand-navy-light/30 hover:shadow-xl transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center group-hover:bg-brand-navy transition-all duration-300">
                    <service.icon className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-text-primary group-hover:text-brand-navy transition-colors">{service.title}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{service.description}</p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-navy-light opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={200}>
            <div className="mt-12 text-center">
              <Link href="/services" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-navy text-white font-semibold hover:bg-brand-navy/90 transition-all shadow-sm hover:shadow-md">
                View All Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* WHY VARITE SECTION */}
      <section className="section-padding bg-bg-secondary relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Why VARITE</p>
                <h2 className="mt-3 font-heading text-4xl lg:text-5xl font-bold text-text-primary">25 Years of Enterprise Trust</h2>
                <p className="mt-6 text-lg text-text-secondary leading-relaxed">
                  Since 2000, VARITE has been the technology partner of choice for Fortune 1000 companies. We combine deep technical expertise with global delivery capabilities to solve the most demanding enterprise challenges.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    "Global delivery across USA, UK, Canada, UAE & India",
                    "350+ consultants spanning 10+ technology domains",
                    "Entrepreneur Magazine HOT 500 — fastest growing companies",
                    "Cisco Executive Mentor Protege Program participant",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="mt-1 w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center flex-shrink-0">
                        <div className="w-2 h-2 rounded-full bg-brand-red" />
                      </div>
                      <span className="text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/about/our-story" className="inline-flex items-center gap-2 text-brand-navy-light font-semibold hover:text-brand-navy transition-colors">
                    Read Our Story <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4">
                  {techServices.map((item) => (
                    <div key={item.name} className="bg-white rounded-xl p-5 border border-border hover:shadow-md transition-all group">
                      <item.icon className="h-7 w-7 text-brand-navy-light group-hover:text-brand-red transition-colors" />
                      <p className="mt-2 text-sm font-medium text-text-primary">{item.name}</p>
                    </div>
                  ))}
                </div>
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-red/5 rounded-2xl -z-10" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-navy/5 rounded-2xl -z-10" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CLIENTS SECTION */}
      <section className="section-padding bg-bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }} />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Our Clients</p>
              <h2 className="mt-3 font-heading text-4xl lg:text-5xl font-bold text-white">Trusted by Industry Leaders</h2>
              <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                VARITE&apos;s credentials with Fortune 1000 clients reflect our ability to deliver enterprise-grade solutions at global scale.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
              {clients.map((client) => (
                <div key={client} className="flex items-center justify-center h-20 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all">
                  <span className="font-heading font-semibold text-white/50 hover:text-white/80 transition-colors text-sm text-center px-2">{client}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={300}>
            <div className="mt-12 text-center">
              <Link href="/excellence/clients" className="inline-flex items-center gap-2 text-text-on-dark-muted hover:text-white font-medium transition-colors">
                View all clients & case studies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* INDUSTRIES SECTION */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Industry Expertise</p>
              <h2 className="mt-3 font-heading text-4xl lg:text-5xl font-bold text-text-primary">Deep Vertical Knowledge</h2>
              <p className="mt-4 text-lg text-text-secondary">Our teams bring domain-specific expertise across the industries that drive the global economy.</p>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { name: "Software & Hardware", icon: Cpu },
              { name: "Telecommunications", icon: Globe },
              { name: "Finance & Banking", icon: TrendingUp },
              { name: "Life Sciences", icon: Shield },
              { name: "Energy", icon: Server },
              { name: "Retail & Insurance", icon: Building2 },
              { name: "Networking & Storage", icon: Database },
              { name: "Clinical Diagnostics", icon: Award },
            ].map((industry, i) => (
              <AnimatedSection key={industry.name} delay={i * 60}>
                <div className="group flex items-center gap-3 p-5 rounded-xl bg-bg-secondary border border-border hover:border-brand-navy-light/30 hover:shadow-md transition-all">
                  <industry.icon className="h-5 w-5 text-brand-navy-light group-hover:text-brand-red transition-colors flex-shrink-0" />
                  <span className="text-sm font-medium text-text-primary">{industry.name}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS & GLOBAL */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection direction="left">
              <div className="bg-white rounded-2xl p-8 lg:p-10 border border-border h-full">
                <Award className="h-10 w-10 text-brand-red mb-4" />
                <h3 className="font-heading text-2xl font-bold text-text-primary">Awards & Recognition</h3>
                <div className="mt-6 space-y-6">
                  <div className="flex gap-4">
                    <div className="w-1 bg-brand-red rounded-full flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-text-primary">Entrepreneur Magazine HOT 500</p>
                      <p className="text-text-secondary mt-1">Ranked #124 among the fastest growing businesses in the United States.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-1 bg-brand-navy-light rounded-full flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-text-primary">Cisco Executive Mentor Protege Program</p>
                      <p className="text-text-secondary mt-1">Proud participant of Cisco&apos;s prestigious EMP2 program, reflecting our commitment to excellence.</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-brand-navy rounded-2xl p-8 lg:p-10 text-white h-full">
                <Globe className="h-10 w-10 text-brand-red mb-4" />
                <h3 className="font-heading text-2xl font-bold">Global Presence</h3>
                <p className="mt-3 text-text-on-dark-muted">With offices across 5 countries, we deliver enterprise solutions wherever your teams operate.</p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { city: "San Jose", label: "USA HQ" },
                    { city: "London", label: "UK" },
                    { city: "Toronto", label: "Canada" },
                    { city: "Dubai", label: "UAE" },
                    { city: "Gurugram", label: "India" },
                    { city: "Bengaluru", label: "India" },
                  ].map((office) => (
                    <div key={office.city} className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-brand-red flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-white">{office.city}</p>
                        <p className="text-xs text-text-on-dark-muted">{office.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Link href="/contact" className="inline-flex items-center gap-2 text-white font-medium hover:text-brand-red transition-colors">
                    Find an office near you <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-brand-navy to-bg-dark rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
              <svg className="absolute top-0 right-0 w-64 h-64 text-brand-red/10" viewBox="0 0 256 256" fill="currentColor">
                <polygon points="256,0 256,256 0,256" />
              </svg>
              <svg className="absolute bottom-0 left-0 w-48 h-48 text-white/5" viewBox="0 0 200 200" fill="currentColor">
                <polygon points="0,200 200,200 0,0" />
              </svg>
              <div className="relative">
                <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white">
                  Your Next Technology Initiative Starts <span className="text-brand-red">Here</span>
                </h2>
                <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                  Whether you need a dedicated development team, specialized talent, or end-to-end technology consulting — VARITE has the experience, expertise, and global reach to deliver.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                    Schedule a Consultation <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link href="/careers" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all">
                    Join Our Team
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
