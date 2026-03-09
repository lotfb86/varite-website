import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Globe, Shield, Cpu, TrendingUp, Server } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Our Clients — Fortune 1000 Trusted",
  description:
    "VARITE serves 15+ Fortune 1000 companies including Cisco, IBM, Oracle, GE, Accenture, Fidelity, and Salesforce. Enterprise technology consulting and staffing trusted by industry leaders.",
};

const clients = [
  { name: "Cisco", industry: "Networking & Telecom", description: "Strategic technology staffing and consulting across Cisco's enterprise divisions." },
  { name: "Oracle", industry: "Enterprise Software", description: "Database, cloud infrastructure, and application development staffing." },
  { name: "IBM", industry: "Technology & Consulting", description: "AI, cloud, and enterprise systems consulting and staffing." },
  { name: "GE", industry: "Industrial & Healthcare", description: "Software engineering, IoT, and data analytics talent." },
  { name: "Accenture", industry: "Consulting & Technology", description: "Specialized technology consultants for digital transformation initiatives." },
  { name: "Fidelity", industry: "Financial Services", description: "Fintech, cybersecurity, and data engineering staffing." },
  { name: "NetApp", industry: "Data Storage", description: "Storage systems, cloud data services, and infrastructure engineering." },
  { name: "Salesforce", industry: "Cloud CRM", description: "Platform development, integration, and consulting services." },
  { name: "Citrix", industry: "Virtualization & Networking", description: "Desktop virtualization, networking, and cloud workspace solutions." },
  { name: "Schneider Electric", industry: "Energy Management", description: "IoT, embedded systems, and industrial automation engineering." },
  { name: "Bio-Rad", industry: "Life Sciences", description: "Clinical diagnostics software, quality systems, and data management." },
  { name: "F5", industry: "Application Security", description: "Security engineering, load balancing, and cloud networking talent." },
  { name: "Brocade", industry: "Data Networking", description: "Network engineering, SAN/NAS, and data center consulting." },
  { name: "Nokia Siemens", industry: "Telecommunications", description: "Telecom infrastructure, 5G, and embedded systems engineering." },
];

const industries = [
  { icon: Cpu, name: "Software & Hardware", count: "6+ clients" },
  { icon: Globe, name: "Telecommunications", count: "3+ clients" },
  { icon: TrendingUp, name: "Finance & Insurance", count: "2+ clients" },
  { icon: Shield, name: "Life Sciences & Clinical", count: "2+ clients" },
  { icon: Server, name: "Energy & Industrial", count: "2+ clients" },
  { icon: Building2, name: "Consulting & Services", count: "2+ clients" },
];

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Clients"
        title="Trusted by the World's Leading"
        titleAccent="Enterprises"
        description="For 25 years, Fortune 1000 companies have relied on VARITE for their most critical technology initiatives. Our client roster reflects our ability to deliver at the highest level of enterprise expectation."
      />

      {/* Client Grid */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Client Portfolio</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">15+ Fortune 1000 Partnerships</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clients.map((client, i) => (
              <AnimatedSection key={client.name} delay={i * 40}>
                <div className="bg-white rounded-2xl p-6 border border-border hover:shadow-lg hover:border-brand-navy-light/30 transition-all group">
                  <div className="flex items-start gap-5">
                    <div className="w-14 h-14 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-navy transition-all">
                      <span className="font-heading text-xl font-bold text-brand-navy group-hover:text-white transition-colors">
                        {client.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-text-primary">{client.name}</h3>
                      <p className="text-sm text-brand-navy-light font-medium">{client.industry}</p>
                      <p className="mt-2 text-sm text-text-secondary">{client.description}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Industry Coverage</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-text-primary">Serving Every Major Technology Vertical</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {industries.map((industry, i) => (
              <AnimatedSection key={industry.name} delay={i * 60}>
                <div className="bg-white rounded-xl p-6 border border-border text-center hover:shadow-md transition-all">
                  <industry.icon className="h-8 w-8 text-brand-navy-light mx-auto mb-3" />
                  <h3 className="font-heading text-sm font-semibold text-text-primary">{industry.name}</h3>
                  <p className="mt-1 text-xs text-text-muted">{industry.count}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-brand-navy to-bg-dark rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
              <svg className="absolute top-0 right-0 w-64 h-64 text-brand-red/10" viewBox="0 0 256 256" fill="currentColor">
                <polygon points="256,0 256,256 0,256" />
              </svg>
              <div className="relative">
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">
                  Join Our Client Roster
                </h2>
                <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                  Discover why Fortune 1000 companies trust VARITE for their most critical technology initiatives.
                </p>
                <div className="mt-8">
                  <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                    Start a Conversation <ArrowRight className="h-5 w-5" />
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
