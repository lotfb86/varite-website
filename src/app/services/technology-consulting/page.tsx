import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Users,
  Globe,
  Brain,
  Shield,
  Database,
  Server,
  Smartphone,
  Cpu,
  Layers,
  CheckCircle2,
  Workflow,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Technology Consulting Services",
  description:
    "Enterprise technology consulting spanning software development, AI/ML, cybersecurity, data services, system integration, and embedded systems. VARITE delivers full-lifecycle solutions for Fortune 1000 companies.",
};

const domains = [
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Full-stack development across Java, Python, .NET, React, Angular, and modern cloud-native frameworks. From greenfield builds to legacy modernization.",
    techs: ["Java", "Python", ".NET", "React", "Angular", "Node.js", "Spring Boot", "Microservices"],
  },
  {
    icon: Brain,
    title: "AI & Machine Learning",
    description:
      "Neural networks, deep learning, NLP, computer vision, and predictive analytics. We help enterprises harness data-driven intelligence at scale.",
    techs: ["TensorFlow", "PyTorch", "NLP", "Computer Vision", "MLOps", "Data Pipelines"],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description:
      "SIEM implementation, endpoint detection & response, vulnerability management, penetration testing, and secure development lifecycle practices.",
    techs: ["SIEM", "EDR", "Penetration Testing", "SOC", "Identity & Access", "Compliance"],
  },
  {
    icon: Database,
    title: "Data Services",
    description:
      "Data modeling, ETL/ELT, data warehousing, BigData ecosystems, and business intelligence solutions for enterprise-scale analytics.",
    techs: ["SQL/NoSQL", "Hadoop", "Spark", "Snowflake", "ETL", "Power BI", "Tableau"],
  },
  {
    icon: Server,
    title: "System Integration",
    description:
      "Connecting disparate enterprise systems with robust middleware, APIs, and integration platforms. ERP, CRM, and legacy system modernization.",
    techs: ["REST/GraphQL APIs", "Middleware", "ERP Integration", "SOA", "Cloud Migration"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Native and cross-platform mobile applications for iOS and Android. Enterprise mobility solutions with security and scalability built in.",
    techs: ["iOS", "Android", "React Native", "Flutter", "Enterprise MDM"],
  },
  {
    icon: Cpu,
    title: "Embedded Systems",
    description:
      "Firmware development, real-time operating systems, IoT platforms, and hardware-software co-design for connected devices and industrial applications.",
    techs: ["RTOS", "IoT", "Firmware", "FPGA", "Industrial Automation"],
  },
  {
    icon: Layers,
    title: "Software Design & Architecture",
    description:
      "Enterprise architecture, microservices design, cloud-native patterns, and technical leadership for complex system transformations.",
    techs: ["Architecture", "Microservices", "Cloud-Native", "DevOps", "CI/CD"],
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Assessment",
    description: "We analyze your technology landscape, identify gaps, and define a strategic roadmap aligned with your business objectives.",
  },
  {
    step: "02",
    title: "Solution Design",
    description: "Our architects design scalable, secure solutions using proven patterns and modern frameworks tailored to your enterprise requirements.",
  },
  {
    step: "03",
    title: "Build & Integrate",
    description: "Experienced engineers deliver production-quality code with automated testing, CI/CD pipelines, and seamless integration into your ecosystem.",
  },
  {
    step: "04",
    title: "Deploy & Optimize",
    description: "We manage deployment, monitor performance, and continuously optimize — ensuring your solutions deliver measurable business value.",
  },
];

export default function TechnologyConsultingPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Consulting"
        title="Enterprise Solutions Across the Full"
        titleAccent="Technology Spectrum"
        description="From AI and cybersecurity to embedded systems and cloud architecture — VARITE delivers end-to-end technology consulting for the world's most demanding enterprises."
      />

      {/* Domains Grid */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                Our Expertise
              </p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">
                Technology Domains We Master
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domains.map((domain, i) => (
              <AnimatedSection key={domain.title} delay={i * 60}>
                <div className="h-full bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all group">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-navy transition-all">
                      <domain.icon className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-heading text-xl font-semibold text-text-primary">
                        {domain.title}
                      </h3>
                      <p className="mt-2 text-text-secondary leading-relaxed">
                        {domain.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {domain.techs.map((tech) => (
                          <span
                            key={tech}
                            className="inline-block px-2.5 py-1 text-xs rounded-md bg-bg-secondary text-text-muted font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                Our Process
              </p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">
                From Strategy to Delivery
              </h2>
              <p className="mt-4 text-lg text-text-secondary">
                A proven engagement model refined over 25 years of enterprise delivery.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 100}>
                <div className="relative bg-white rounded-2xl p-8 border border-border h-full">
                  <span className="font-heading text-5xl font-bold text-brand-red/10">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-text-secondary text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose VARITE for Consulting */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">
                  Why VARITE
                </p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">
                  Enterprise-Grade Consulting, Global Delivery
                </h2>
                <div className="mt-8 space-y-5">
                  {[
                    "25+ years serving Fortune 1000 companies — Cisco, IBM, Oracle, GE",
                    "350+ consultants spanning 10+ technology domains",
                    "Global delivery centers in USA, UK, Canada, UAE & India",
                    "Rigorous quality standards with Agile and DevOps practices",
                    "Flexible engagement models — project-based, time & materials, or dedicated teams",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-brand-red mt-0.5 flex-shrink-0" />
                      <span className="text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-brand-navy rounded-2xl p-8 lg:p-10 text-white">
                <Workflow className="h-10 w-10 text-brand-red mb-4" />
                <h3 className="font-heading text-2xl font-bold">
                  Engagement Models
                </h3>
                <p className="mt-3 text-text-on-dark-muted">
                  We adapt to your needs with flexible delivery options.
                </p>
                <div className="mt-6 space-y-4">
                  {[
                    { title: "Project-Based", desc: "Fixed scope and timeline with milestone-based delivery." },
                    { title: "Time & Materials", desc: "Flexible engagements that scale with your requirements." },
                    { title: "Dedicated Teams", desc: "Full-time resources working exclusively on your projects." },
                    { title: "Staff Augmentation", desc: "Individual experts embedded within your existing teams." },
                  ].map((model) => (
                    <div key={model.title} className="border-l-2 border-brand-red/40 pl-4">
                      <p className="font-semibold text-white text-sm">{model.title}</p>
                      <p className="text-text-on-dark-muted text-sm mt-0.5">{model.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related Services & CTA */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-3xl font-bold text-text-primary">
                Related Services
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <AnimatedSection delay={0}>
              <Link
                href="/services/staffing-solutions"
                className="group block bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all"
              >
                <Users className="h-8 w-8 text-brand-navy-light mb-3" />
                <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">
                  Staffing Solutions
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Find the right talent — permanent, contract, or contract-to-hire.
                </p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-navy-light">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <Link
                href="/services/virtual-teams"
                className="group block bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all"
              >
                <Globe className="h-8 w-8 text-brand-navy-light mb-3" />
                <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">
                  Virtual Teams
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Dedicated offshore teams managed through our proven delivery model.
                </p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-navy-light">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={200}>
            <div className="mt-16 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl"
              >
                Discuss Your Project <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
