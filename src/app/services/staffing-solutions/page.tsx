import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Code2,
  Globe,
  CheckCircle2,
  Briefcase,
  UserCheck,
  Clock,
  Target,
  TrendingUp,
  Building2,
  Shield,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "IT Staffing Solutions",
  description:
    "VARITE provides enterprise IT staffing — permanent, contract, and contract-to-hire placement across technology, finance, and operations. Serving Fortune 1000 companies since 2000.",
};

const staffingTypes = [
  {
    icon: UserCheck,
    title: "Permanent Placement",
    description:
      "Full-time hires vetted through our rigorous screening process. We identify candidates who match both your technical requirements and organizational culture.",
  },
  {
    icon: Clock,
    title: "Contract Staffing",
    description:
      "Skilled professionals for project-based or time-bound engagements. Scale your team quickly with pre-vetted talent available on short notice.",
  },
  {
    icon: Briefcase,
    title: "Contract-to-Hire",
    description:
      "Evaluate talent on the job before making a permanent commitment. Reduce hiring risk while maintaining project momentum.",
  },
  {
    icon: Target,
    title: "Executive Search",
    description:
      "Leadership-level placements for CTO, VP of Engineering, Director, and other senior technology roles. Confidential, targeted recruitment.",
  },
];

const domains = [
  { icon: Code2, name: "Software Engineering", roles: "Full-stack, Backend, Frontend, DevOps" },
  { icon: Shield, name: "Cybersecurity", roles: "SOC Analysts, Security Engineers, CISO" },
  { icon: TrendingUp, name: "Data & Analytics", roles: "Data Engineers, ML Engineers, BI Analysts" },
  { icon: Globe, name: "Cloud & Infrastructure", roles: "AWS, Azure, GCP, SRE" },
  { icon: Building2, name: "Finance & Operations", roles: "Financial Analysts, Project Managers" },
  { icon: Users, name: "QA & Testing", roles: "Automation, Performance, Manual QA" },
];

const process = [
  { step: "01", title: "Requirements Analysis", description: "We deeply understand your technical needs, team dynamics, and hiring timeline." },
  { step: "02", title: "Talent Sourcing", description: "Our recruiters tap into a vetted network of 10,000+ technology professionals." },
  { step: "03", title: "Rigorous Screening", description: "Technical assessments, behavioral interviews, and reference checks ensure quality." },
  { step: "04", title: "Presentation & Placement", description: "Curated shortlists with detailed candidate profiles, fast scheduling, and onboarding support." },
];

export default function StaffingSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Staffing Solutions"
        title="The Right Talent, Right"
        titleAccent="When You Need Them"
        description="Permanent, contract, and contract-to-hire staffing across technology, finance, and operations. VARITE's recruiters bring 25 years of enterprise hiring expertise to every placement."
      />

      {/* Staffing Types */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Engagement Models</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">Flexible Staffing Models</h2>
              <p className="mt-4 text-lg text-text-secondary">Choose the hiring model that aligns with your timeline, budget, and team structure.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {staffingTypes.map((type, i) => (
              <AnimatedSection key={type.title} delay={i * 80}>
                <div className="h-full bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center group-hover:bg-brand-navy transition-all">
                    <type.icon className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-text-primary">{type.title}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{type.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Domains We Staff */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Domains We Staff</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">Deep Domain Expertise</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((domain, i) => (
              <AnimatedSection key={domain.name} delay={i * 60}>
                <div className="bg-white rounded-xl p-6 border border-border hover:shadow-md transition-all">
                  <domain.icon className="h-7 w-7 text-brand-navy-light mb-3" />
                  <h3 className="font-heading text-lg font-semibold text-text-primary">{domain.name}</h3>
                  <p className="mt-1 text-sm text-text-muted">{domain.roles}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Our Process</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">How We Deliver Talent</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 100}>
                <div className="relative bg-bg-secondary rounded-2xl p-8 border border-border h-full">
                  <span className="font-heading text-5xl font-bold text-brand-red/10">{step.step}</span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-text-primary">{step.title}</h3>
                  <p className="mt-2 text-text-secondary text-sm leading-relaxed">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why VARITE for Staffing */}
      <section className="section-padding bg-bg-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">The VARITE Difference</p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-white">Why Companies Choose VARITE for Staffing</h2>
                <div className="mt-8 space-y-5">
                  {[
                    "25+ years of enterprise IT hiring — we understand your standards",
                    "Network of 10,000+ pre-vetted technology professionals",
                    "Average time-to-fill: 2-3 weeks for specialized roles",
                    "94% first-year retention rate on permanent placements",
                    "Dedicated account managers with deep industry knowledge",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-brand-red mt-0.5 flex-shrink-0" />
                      <span className="text-text-on-dark-muted">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "10K+", label: "Vetted Professionals" },
                  { value: "94%", label: "Retention Rate" },
                  { value: "2-3", label: "Weeks Avg Fill Time" },
                  { value: "25+", label: "Years Experience" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-bg-dark-secondary rounded-xl p-6 border border-border-dark text-center">
                    <div className="font-heading text-3xl font-bold text-white">{stat.value}</div>
                    <div className="mt-1 text-sm text-text-on-dark-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related Services & CTA */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
            <AnimatedSection delay={0}>
              <Link href="/services/technology-consulting" className="group block bg-bg-secondary rounded-2xl p-8 border border-border hover:shadow-lg transition-all">
                <Code2 className="h-8 w-8 text-brand-navy-light mb-3" />
                <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">Technology Consulting</h3>
                <p className="mt-2 text-sm text-text-secondary">End-to-end development, AI/ML, cybersecurity, and more.</p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-navy-light">Learn more <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <Link href="/services/virtual-teams" className="group block bg-bg-secondary rounded-2xl p-8 border border-border hover:shadow-lg transition-all">
                <Globe className="h-8 w-8 text-brand-navy-light mb-3" />
                <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">Virtual Teams</h3>
                <p className="mt-2 text-sm text-text-secondary">Dedicated offshore teams with VARITE&apos;s proven delivery model.</p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-navy-light">Learn more <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <div className="text-center">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                Find Your Next Hire <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
