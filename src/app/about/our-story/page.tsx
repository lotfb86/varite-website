import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Globe,
  Users,
  Building2,
  Award,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Our Story — 25+ Years of Enterprise Excellence",
  description:
    "Founded in 2000, VARITE has grown from a Silicon Valley startup to a global technology consultancy serving Fortune 1000 companies across USA, UK, Canada, UAE & India.",
};

const milestones = [
  { year: "2000", event: "Founded in San Jose, California — focused on technology staffing for Silicon Valley enterprises." },
  { year: "2003", event: "Secured first Fortune 500 client engagements with Cisco and IBM." },
  { year: "2006", event: "Expanded into technology consulting — software development, system integration, and QA." },
  { year: "2008", event: "Ranked #124 on Entrepreneur Magazine's HOT 500 fastest growing companies." },
  { year: "2010", event: "Opened offshore delivery centers in Gurugram and Bengaluru, India." },
  { year: "2013", event: "Selected for Cisco's Executive Mentor Protege Program (EMP2)." },
  { year: "2016", event: "Expanded global presence to London, Toronto, and Dubai." },
  { year: "2020", event: "Celebrated 20 years of operation — 350+ consultants serving 15+ Fortune 1000 clients." },
  { year: "2025", event: "25 years of enterprise trust — delivering AI/ML, cybersecurity, and cloud solutions at global scale." },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="25 Years of Enterprise"
        titleAccent="Technology Leadership"
        description="From a Silicon Valley startup to a global technology consultancy — VARITE's story is one of relentless focus on client success, technical excellence, and global growth."
      />

      {/* Stats Band */}
      <section className="relative -mt-4 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: "2000", label: "Founded", icon: Calendar },
              { value: "350+", label: "Consultants", icon: Users },
              { value: "15+", label: "Fortune 1000 Clients", icon: Building2 },
              { value: "7", label: "Global Offices", icon: Globe },
            ].map((stat, i) => (
              <AnimatedSection key={stat.label} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-border text-center">
                  <stat.icon className="h-7 w-7 text-brand-red mx-auto mb-2" />
                  <div className="font-heading text-3xl font-bold text-brand-navy">{stat.value}</div>
                  <div className="mt-1 text-sm text-text-muted">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* The VARITE Story */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <AnimatedSection direction="left">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Who We Are</p>
                <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">
                  Experience. Expertise. Excellence.
                </h2>
                <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
                  <p>
                    VARITE was founded in 2000 in San Jose, California, at the heart of Silicon Valley&apos;s technology ecosystem. What began as a focused IT staffing firm has evolved into a comprehensive technology consultancy serving some of the world&apos;s most recognized enterprises.
                  </p>
                  <p>
                    For over two decades, we have built lasting partnerships with Fortune 1000 companies including Cisco, IBM, Oracle, GE, Fidelity, and Salesforce. These relationships are founded on a simple principle: deliver exceptional technical talent and solutions that consistently exceed expectations.
                  </p>
                  <p>
                    Today, VARITE operates across three core service lines — technology consulting, staffing solutions, and virtual teams — with global delivery capabilities spanning the United States, United Kingdom, Canada, United Arab Emirates, and India.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="bg-brand-navy rounded-2xl p-8 lg:p-10 text-white">
                <h3 className="font-heading text-2xl font-bold">What Drives Us</h3>
                <div className="mt-6 space-y-6">
                  {[
                    { title: "Client-First Focus", desc: "Every engagement is measured by the value we deliver to our clients — not by the hours we bill." },
                    { title: "Technical Depth", desc: "We don't generalize. Our consultants are domain specialists with 10+ years of hands-on enterprise experience." },
                    { title: "Global Scale, Local Care", desc: "Seven offices across five countries, but every client gets a dedicated account team that knows their business." },
                    { title: "Continuous Growth", desc: "We invest in our people with ongoing training, certifications, and career development programs." },
                  ].map((item) => (
                    <div key={item.title} className="border-l-2 border-brand-red/40 pl-4">
                      <p className="font-semibold text-white text-sm">{item.title}</p>
                      <p className="text-text-on-dark-muted text-sm mt-0.5">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Our Journey</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">Key Milestones</h2>
            </div>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, i) => (
              <AnimatedSection key={milestone.year} delay={i * 60}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex-shrink-0 w-20 text-right">
                    <span className="font-heading text-lg font-bold text-brand-navy">{milestone.year}</span>
                  </div>
                  <div className="relative flex-shrink-0">
                    <div className="w-3 h-3 rounded-full bg-brand-red mt-2" />
                    {i < milestones.length - 1 && (
                      <div className="absolute top-5 left-1.5 w-px h-full bg-border -translate-x-1/2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className="text-text-secondary leading-relaxed">{milestone.event}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Global Presence</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">7 Offices Across 5 Countries</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { city: "San Jose, CA", label: "Global Headquarters", address: "1871 The Alameda, Suite 120, San Jose, CA 95126" },
              { city: "London", label: "UK Office", address: "United Kingdom" },
              { city: "Toronto", label: "Canada Office", address: "Canada" },
              { city: "Dubai", label: "UAE Office", address: "United Arab Emirates" },
              { city: "Gurugram", label: "India — Development Center", address: "Delhi NCR, India" },
              { city: "Bengaluru", label: "India — Development Center", address: "Karnataka, India" },
            ].map((office, i) => (
              <AnimatedSection key={office.city} delay={i * 60}>
                <div className="bg-bg-secondary rounded-xl p-6 border border-border">
                  <MapPin className="h-5 w-5 text-brand-red mb-3" />
                  <h3 className="font-heading text-lg font-semibold text-text-primary">{office.city}</h3>
                  <p className="text-sm text-brand-navy-light font-medium">{office.label}</p>
                  <p className="mt-1 text-sm text-text-muted">{office.address}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative bg-gradient-to-br from-brand-navy to-bg-dark rounded-3xl p-12 lg:p-20 text-center overflow-hidden">
              <svg className="absolute top-0 right-0 w-64 h-64 text-brand-red/10" viewBox="0 0 256 256" fill="currentColor">
                <polygon points="256,0 256,256 0,256" />
              </svg>
              <div className="relative">
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">
                  Ready to Work with <span className="text-brand-red">VARITE</span>?
                </h2>
                <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                  Join the Fortune 1000 companies that trust VARITE for their most critical technology initiatives.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                    Get Started <ArrowRight className="h-5 w-5" />
                  </Link>
                  <Link href="/about/vision-mission" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all">
                    Our Vision & Mission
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
