import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Users,
  Globe,
  CheckCircle2,
  Shield,
  Clock,
  MapPin,
  Monitor,
  Lock,
  Zap,
  HeadphonesIcon,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Virtual Teams — Offshore Development",
  description:
    "Build dedicated offshore development teams with VARITE's proven delivery model. Full-time engineers in India and UK, IP protection, and seamless integration with your in-house teams.",
};

const benefits = [
  {
    icon: Users,
    title: "Dedicated Resources",
    description: "Full-time engineers working exclusively on your projects — not shared across clients.",
  },
  {
    icon: Lock,
    title: "IP Protection",
    description: "Comprehensive NDAs, secure development environments, and strict access controls.",
  },
  {
    icon: Monitor,
    title: "Transparent Operations",
    description: "Daily standups, sprint reviews, and real-time dashboards — full visibility into your team's output.",
  },
  {
    icon: Clock,
    title: "Time Zone Overlap",
    description: "Minimum 4 hours of overlap with US teams. Extended coverage options available.",
  },
  {
    icon: Zap,
    title: "Fast Ramp-Up",
    description: "Go from zero to productive team in 4-6 weeks. VARITE handles recruitment, onboarding, and infrastructure.",
  },
  {
    icon: HeadphonesIcon,
    title: "VARITE-Managed",
    description: "We handle HR, facilities, equipment, and career development — you focus on product and engineering.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Define Requirements",
    description: "We work with you to define team composition, skill sets, and project scope.",
  },
  {
    step: "02",
    title: "Recruit & Vet",
    description: "VARITE recruits, screens, and shortlists candidates. You make the final selection.",
  },
  {
    step: "03",
    title: "Onboard & Integrate",
    description: "Your new team members are onboarded into your tools, processes, and codebases.",
  },
  {
    step: "04",
    title: "Deliver & Scale",
    description: "The team operates as your own. Scale up or down based on project demands.",
  },
];

export default function VirtualTeamsPage() {
  return (
    <>
      <PageHero
        eyebrow="Virtual Teams"
        title="Your Dedicated Offshore"
        titleAccent="Development Team"
        description="Build and manage full-time engineering teams through VARITE's proven offshore delivery model. All the talent of an in-house team, with the economics and scalability of offshore development."
      />

      {/* Key Benefits */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Why Virtual Teams</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">The Best of Both Worlds</h2>
              <p className="mt-4 text-lg text-text-secondary">Enterprise-grade talent with the cost efficiency and scalability of offshore delivery.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, i) => (
              <AnimatedSection key={benefit.title} delay={i * 60}>
                <div className="h-full bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center group-hover:bg-brand-navy transition-all">
                    <benefit.icon className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-semibold text-text-primary">{benefit.title}</h3>
                  <p className="mt-2 text-text-secondary text-sm leading-relaxed">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-bg-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">How It Works</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-white">From Zero to Team in Weeks</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((step, i) => (
              <AnimatedSection key={step.step} delay={i * 100}>
                <div className="bg-bg-dark-secondary rounded-2xl p-8 border border-border-dark h-full">
                  <span className="font-heading text-5xl font-bold text-brand-red/20">{step.step}</span>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-text-on-dark-muted text-sm leading-relaxed">{step.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Centers */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Delivery Centers</p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">Global Delivery Infrastructure</h2>
                <p className="mt-4 text-lg text-text-secondary leading-relaxed">
                  VARITE operates development centers in India&apos;s top technology hubs, providing access to a deep talent pool of enterprise-grade engineers.
                </p>
                <div className="mt-8 space-y-5">
                  {[
                    { city: "Gurugram (Delhi NCR)", desc: "Primary development center — enterprise Java, .NET, cloud, and DevOps teams" },
                    { city: "Bengaluru", desc: "AI/ML, data engineering, and mobile development center" },
                    { city: "London, UK", desc: "European nearshore option for UK and EU-based clients" },
                  ].map((center, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-brand-red mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-text-primary">{center.city}</p>
                        <p className="text-sm text-text-secondary mt-0.5">{center.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "50%+", label: "Cost Savings vs. Onshore" },
                  { value: "4-6", label: "Weeks to Productive Team" },
                  { value: "4h+", label: "Daily Time Zone Overlap" },
                  { value: "100%", label: "IP Protection Guarantee" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl p-6 border border-border text-center">
                    <div className="font-heading text-3xl font-bold text-brand-navy">{stat.value}</div>
                    <div className="mt-1 text-sm text-text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* What VARITE Handles */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-3xl font-bold text-text-primary">What VARITE Handles for You</h2>
              <p className="mt-4 text-lg text-text-secondary">Focus on your product. We handle everything else.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              "Talent Recruitment",
              "Technical Screening",
              "Onboarding",
              "Office & Infrastructure",
              "Equipment & Software",
              "HR & Benefits",
              "Career Development",
              "Retention & Engagement",
            ].map((item, i) => (
              <AnimatedSection key={item} delay={i * 40}>
                <div className="flex items-center gap-2 p-4 rounded-xl bg-bg-secondary border border-border">
                  <CheckCircle2 className="h-4 w-4 text-brand-red flex-shrink-0" />
                  <span className="text-sm font-medium text-text-primary">{item}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Related & CTA */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
            <AnimatedSection delay={0}>
              <Link href="/services/technology-consulting" className="group block bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all">
                <Code2 className="h-8 w-8 text-brand-navy-light mb-3" />
                <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">Technology Consulting</h3>
                <p className="mt-2 text-sm text-text-secondary">Full-spectrum consulting across 10+ technology domains.</p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-navy-light">Learn more <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <Link href="/services/staffing-solutions" className="group block bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all">
                <Users className="h-8 w-8 text-brand-navy-light mb-3" />
                <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">Staffing Solutions</h3>
                <p className="mt-2 text-sm text-text-secondary">Permanent, contract, and contract-to-hire talent.</p>
                <span className="mt-3 flex items-center gap-1 text-sm font-medium text-brand-navy-light">Learn more <ArrowRight className="h-3.5 w-3.5" /></span>
              </Link>
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <div className="text-center">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                Build Your Virtual Team <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
