import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Globe,
  Briefcase,
  GraduationCap,
  Heart,
  TrendingUp,
  Users,
  Zap,
  CheckCircle2,
  Building2,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Careers — Join VARITE",
  description:
    "Join VARITE and work with Fortune 1000 clients on cutting-edge technology projects. Openings in USA, UK, Canada, UAE & India across software engineering, AI/ML, cybersecurity, and more.",
};

const benefits = [
  {
    icon: Building2,
    title: "Fortune 1000 Clients",
    description: "Work on projects for Cisco, IBM, Oracle, GE, and other industry leaders.",
  },
  {
    icon: Globe,
    title: "Global Opportunities",
    description: "Positions across USA, UK, Canada, UAE & India with relocation support.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Growth",
    description: "Certifications, training programs, and mentorship for continuous development.",
  },
  {
    icon: Heart,
    title: "Comprehensive Benefits",
    description: "Health, dental, vision, 401(k), and paid time off for US-based employees.",
  },
  {
    icon: TrendingUp,
    title: "Career Advancement",
    description: "Clear growth paths with regular performance reviews and promotion opportunities.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Work alongside experienced professionals in a supportive, team-oriented environment.",
  },
];

const openings = [
  { title: "Senior Java Developer", location: "San Jose, CA", type: "Full-time", category: "Engineering" },
  { title: "Cybersecurity Analyst", location: "Remote (USA)", type: "Contract", category: "Security" },
  { title: "Data Engineer", location: "San Jose, CA", type: "Full-time", category: "Data" },
  { title: "Full-Stack Developer (.NET)", location: "Toronto, Canada", type: "Full-time", category: "Engineering" },
  { title: "DevOps Engineer", location: "Gurugram, India", type: "Full-time", category: "Engineering" },
  { title: "ML Engineer", location: "Bengaluru, India", type: "Full-time", category: "AI/ML" },
  { title: "React Frontend Developer", location: "Remote (USA)", type: "Contract-to-Hire", category: "Engineering" },
  { title: "Salesforce Developer", location: "San Jose, CA", type: "Contract", category: "CRM" },
];

const regions = [
  { name: "North America", locations: ["San Jose, CA (HQ)", "Toronto, Canada"], count: "200+" },
  { name: "Europe & Middle East", locations: ["London, UK", "Dubai, UAE"], count: "50+" },
  { name: "Asia Pacific", locations: ["Gurugram, India", "Bengaluru, India"], count: "100+" },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at VARITE"
        title="Build Your Career with"
        titleAccent="Enterprise Leaders"
        description="Join 350+ technology professionals working on cutting-edge projects for Fortune 1000 companies. VARITE offers global opportunities, competitive benefits, and a culture of growth."
      />

      {/* Why Join VARITE */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Why VARITE</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">Why Top Technologists Choose VARITE</h2>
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

      {/* Current Openings */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Open Positions</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">Current Opportunities</h2>
              <p className="mt-4 text-lg text-text-secondary">
                Explore our open positions across multiple technology domains and regions.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-3 max-w-4xl mx-auto">
            {openings.map((job, i) => (
              <AnimatedSection key={job.title} delay={i * 40}>
                <div className="bg-white rounded-xl p-6 border border-border hover:shadow-md hover:border-brand-navy-light/30 transition-all group cursor-pointer">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-text-primary group-hover:text-brand-navy transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-2">
                        <span className="flex items-center gap-1 text-sm text-text-muted">
                          <MapPin className="h-3.5 w-3.5" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-text-muted">
                          <Briefcase className="h-3.5 w-3.5" /> {job.type}
                        </span>
                        <span className="inline-block px-2.5 py-0.5 text-xs rounded-full bg-brand-navy/5 text-brand-navy font-medium">
                          {job.category}
                        </span>
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      className="flex-shrink-0 inline-flex items-center gap-1 px-5 py-2.5 rounded-lg bg-brand-navy text-white text-sm font-semibold hover:bg-brand-navy/90 transition-all"
                    >
                      Apply <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={200}>
            <div className="mt-8 text-center">
              <p className="text-text-muted">
                Don&apos;t see a role that fits?{" "}
                <Link href="/contact" className="text-brand-navy-light font-medium hover:text-brand-navy transition-colors">
                  Send us your resume
                </Link>{" "}
                — we&apos;re always looking for exceptional talent.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section-padding bg-bg-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Work Globally</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-white">Opportunities in 5 Countries</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((region, i) => (
              <AnimatedSection key={region.name} delay={i * 100}>
                <div className="bg-bg-dark-secondary rounded-2xl p-8 border border-border-dark h-full">
                  <div className="font-heading text-3xl font-bold text-white mb-1">{region.count}</div>
                  <h3 className="font-heading text-lg font-semibold text-brand-red">{region.name}</h3>
                  <div className="mt-4 space-y-2">
                    {region.locations.map((loc) => (
                      <div key={loc} className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-text-on-dark-muted flex-shrink-0" />
                        <span className="text-sm text-text-on-dark-muted">{loc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-brand-navy to-bg-dark rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
              <svg className="absolute top-0 right-0 w-64 h-64 text-brand-red/10" viewBox="0 0 256 256" fill="currentColor">
                <polygon points="256,0 256,256 0,256" />
              </svg>
              <div className="relative">
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">
                  Ready to Join <span className="text-brand-red">VARITE</span>?
                </h2>
                <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                  Take the next step in your technology career. Apply today or reach out to learn about upcoming opportunities.
                </p>
                <div className="mt-8">
                  <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                    Apply Now <ArrowRight className="h-5 w-5" />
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
