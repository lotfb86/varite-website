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
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Enterprise Technology Services",
  description:
    "VARITE offers comprehensive technology consulting, IT staffing, and virtual team solutions. Software development, AI/ML, cybersecurity, data services, and more for Fortune 1000 enterprises.",
};

const coreServices = [
  {
    icon: Code2,
    title: "Technology Consulting",
    description:
      "End-to-end software development, system integration, AI/ML, cybersecurity, and data services. From architecture to production, we build enterprise solutions across the full technology spectrum.",
    href: "/services/technology-consulting",
    capabilities: [
      "Software Development",
      "AI & Machine Learning",
      "Cybersecurity",
      "Data Services",
      "System Integration",
    ],
  },
  {
    icon: Users,
    title: "Staffing Solutions",
    description:
      "Permanent, contract, and contract-to-hire talent acquisition across technology, finance, and operations. Rigorous vetting, fast placement, and deep domain expertise.",
    href: "/services/staffing-solutions",
    capabilities: [
      "IT Staffing",
      "Finance & Accounting",
      "Contract & Contract-to-Hire",
      "Permanent Placement",
      "Executive Search",
    ],
  },
  {
    icon: Globe,
    title: "Virtual Teams",
    description:
      "Dedicated offshore development teams managed through our proven delivery model. Full-time engineers operating as an extension of your in-house team, with VARITE handling recruitment, infrastructure, and management.",
    href: "/services/virtual-teams",
    capabilities: [
      "Dedicated Teams",
      "Managed Delivery",
      "India & UK Centers",
      "IP Protection",
      "Agile Methodology",
    ],
  },
];

const techDomains = [
  { icon: Code2, name: "Software Development" },
  { icon: Layers, name: "Software Design" },
  { icon: Brain, name: "AI & Machine Learning" },
  { icon: Shield, name: "Cybersecurity" },
  { icon: Server, name: "System Integration" },
  { icon: Database, name: "Data Services" },
  { icon: Smartphone, name: "Mobile Development" },
  { icon: Cpu, name: "Embedded Systems" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Technology Services Built for"
        titleAccent="Enterprise Scale"
        description="From consulting and development to staffing and managed offshore teams — VARITE delivers the full spectrum of technology services that Fortune 1000 companies demand."
      />

      {/* Core Services */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {coreServices.map((service, i) => (
              <AnimatedSection key={service.title} delay={i * 100}>
                <Link
                  href={service.href}
                  className="group block bg-white rounded-2xl border border-border hover:border-brand-navy-light/30 hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  <div className="p-8 lg:p-12">
                    <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-2xl bg-brand-navy/5 flex items-center justify-center group-hover:bg-brand-navy transition-all duration-300">
                          <service.icon className="h-8 w-8 text-brand-navy group-hover:text-white transition-colors" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h2 className="font-heading text-2xl lg:text-3xl font-bold text-text-primary group-hover:text-brand-navy transition-colors">
                          {service.title}
                        </h2>
                        <p className="mt-3 text-lg text-text-secondary leading-relaxed max-w-3xl">
                          {service.description}
                        </p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {service.capabilities.map((cap) => (
                            <span
                              key={cap}
                              className="inline-block px-3 py-1.5 text-sm rounded-lg bg-bg-secondary text-text-secondary font-medium"
                            >
                              {cap}
                            </span>
                          ))}
                        </div>
                        <div className="mt-6 flex items-center gap-2 text-brand-navy-light font-semibold group-hover:text-brand-navy transition-colors">
                          Learn more <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Domains Grid */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                Technology Domains
              </p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">
                Full-Spectrum Technical Expertise
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                Our consultants and engineers bring deep specialization across every major technology domain.
              </p>
            </div>
          </AnimatedSection>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {techDomains.map((domain, i) => (
              <AnimatedSection key={domain.name} delay={i * 60}>
                <div className="bg-white rounded-xl p-6 border border-border hover:shadow-md transition-all group text-center">
                  <domain.icon className="h-8 w-8 text-brand-navy-light group-hover:text-brand-red transition-colors mx-auto" />
                  <p className="mt-3 text-sm font-semibold text-text-primary">
                    {domain.name}
                  </p>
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
                  Not sure which service fits your needs?
                </h2>
                <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                  Our consultants will assess your requirements and recommend the optimal engagement model — consulting, staffing, or managed teams.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl"
                  >
                    Talk to an Expert <ArrowRight className="h-5 w-5" />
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
