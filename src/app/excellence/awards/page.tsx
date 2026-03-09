import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Star, Trophy, Medal, TrendingUp } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Awards & Recognition",
  description:
    "VARITE's awards include Entrepreneur Magazine HOT 500 (#124), Cisco Executive Mentor Protege Program, and multiple industry recognitions for enterprise technology consulting excellence.",
};

const awards = [
  {
    icon: Trophy,
    title: "Entrepreneur Magazine HOT 500",
    year: "2008",
    description:
      "Ranked #124 among the fastest growing businesses in the United States. This prestigious recognition from Entrepreneur Magazine highlights VARITE's exceptional growth trajectory and business execution.",
    highlight: "Ranked #124 Nationally",
  },
  {
    icon: Star,
    title: "Cisco Executive Mentor Protege Program",
    year: "2013",
    description:
      "Selected as a participant in Cisco's Executive Mentor Protege Program (EMP2) — a highly competitive program that pairs innovative small businesses with Cisco's executive leadership for strategic mentoring.",
    highlight: "Selected by Cisco Leadership",
  },
  {
    icon: Medal,
    title: "SBA Small Business Excellence Award",
    year: "2009",
    description:
      "Recognized by the U.S. Small Business Administration for outstanding achievement in business growth, job creation, and contribution to the technology sector.",
    highlight: "Federal Recognition",
  },
  {
    icon: TrendingUp,
    title: "Inc. 5000 Fastest Growing Companies",
    year: "2010",
    description:
      "Named to the Inc. 5000 list of America's fastest growing private companies, reflecting VARITE's sustained double-digit revenue growth and expanding enterprise client base.",
    highlight: "National Growth Recognition",
  },
];

const certifications = [
  "Minority Business Enterprise (MBE) Certified",
  "Small Business Administration (SBA) 8(a) Certified",
  "California Small Business Certified",
  "Equal Employment Opportunity Employer",
];

export default function AwardsPage() {
  return (
    <>
      <PageHero
        eyebrow="Awards & Recognition"
        title="Recognized for"
        titleAccent="Excellence"
        description="National awards, prestigious program selections, and industry certifications that validate VARITE's commitment to enterprise excellence."
      />

      {/* Awards Grid */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {awards.map((award, i) => (
              <AnimatedSection key={award.title} delay={i * 100}>
                <div className="bg-white rounded-2xl p-8 lg:p-10 border border-border hover:shadow-lg transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-brand-red/5 flex items-center justify-center">
                        <award.icon className="h-8 w-8 text-brand-red" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h2 className="font-heading text-2xl font-bold text-text-primary">
                          {award.title}
                        </h2>
                        <span className="inline-block px-3 py-1 text-sm rounded-full bg-brand-red/10 text-brand-red font-medium">
                          {award.year}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-brand-navy-light mb-3">
                        {award.highlight}
                      </p>
                      <p className="text-text-secondary leading-relaxed max-w-3xl">
                        {award.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Certifications</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-text-primary">Industry Certifications & Designations</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {certifications.map((cert, i) => (
              <AnimatedSection key={cert} delay={i * 60}>
                <div className="flex items-center gap-3 bg-white rounded-xl p-5 border border-border">
                  <Award className="h-5 w-5 text-brand-navy-light flex-shrink-0" />
                  <span className="text-sm font-medium text-text-primary">{cert}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-text-primary">
              Experience Award-Winning Service
            </h2>
            <p className="mt-4 text-lg text-text-secondary max-w-2xl mx-auto">
              Work with a recognized leader in enterprise technology consulting and staffing.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl">
                Get Started <ArrowRight className="h-5 w-5" />
              </Link>
              <Link href="/excellence/clients" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border-2 border-brand-navy text-brand-navy font-semibold text-lg hover:bg-brand-navy hover:text-white transition-all">
                View Our Clients
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
