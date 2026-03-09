import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  Target,
  Heart,
  Lightbulb,
  Handshake,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description:
    "VARITE's vision is to be the most trusted technology partner for enterprise organizations worldwide. Our mission: deliver exceptional talent and solutions that drive measurable business impact.",
};

const values = [
  {
    icon: Handshake,
    title: "Integrity",
    description: "We operate with transparency, honesty, and accountability in every engagement.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We continuously adopt emerging technologies and methodologies to deliver cutting-edge solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Excellence",
    description: "We hold ourselves to the highest standards of quality, precision, and professional conduct.",
  },
  {
    icon: Heart,
    title: "People-First",
    description: "Our people are our greatest asset. We invest in their growth, well-being, and career development.",
  },
  {
    icon: TrendingUp,
    title: "Client Success",
    description: "We measure our success by the measurable business impact we create for our clients.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work as an extension of our clients' teams, building partnerships that endure.",
  },
];

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Vision & Mission"
        title="Guided by Purpose, Driven by"
        titleAccent="Excellence"
        description="For 25 years, VARITE has been guided by a clear vision and a mission to deliver exceptional value to every client, consultant, and community we serve."
      />

      {/* Vision & Mission Cards */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedSection direction="left">
              <div className="h-full bg-brand-navy rounded-2xl p-10 lg:p-12 text-white">
                <Eye className="h-12 w-12 text-brand-red mb-6" />
                <h2 className="font-heading text-3xl font-bold">Our Vision</h2>
                <p className="mt-6 text-xl text-text-on-dark-muted leading-relaxed">
                  To be the most trusted technology partner for enterprise organizations worldwide — recognized for our technical depth, global reach, and unwavering commitment to client success.
                </p>
                <div className="mt-8 pt-8 border-t border-white/10">
                  <p className="text-sm text-text-on-dark-muted">
                    We envision a future where every enterprise has access to world-class technology talent and solutions, regardless of geography.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="h-full bg-white rounded-2xl p-10 lg:p-12 border border-border">
                <Target className="h-12 w-12 text-brand-navy mb-6" />
                <h2 className="font-heading text-3xl font-bold text-text-primary">Our Mission</h2>
                <p className="mt-6 text-xl text-text-secondary leading-relaxed">
                  To deliver exceptional technology talent and enterprise solutions that drive measurable business impact — empowering organizations to innovate, scale, and lead in their industries.
                </p>
                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-sm text-text-muted">
                    We achieve this through deep domain expertise, rigorous quality standards, and a global delivery model refined over 25 years of enterprise service.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Core Values</p>
              <h2 className="mt-3 font-heading text-4xl font-bold text-text-primary">The Principles That Guide Us</h2>
              <p className="mt-4 text-lg text-text-secondary">
                These values are not aspirational statements — they are the operational principles that govern every decision, engagement, and interaction at VARITE.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 80}>
                <div className="h-full bg-white rounded-2xl p-8 border border-border hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 flex items-center justify-center group-hover:bg-brand-navy transition-all">
                    <value.icon className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-text-primary">{value.title}</h3>
                  <p className="mt-2 text-text-secondary leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Promise */}
      <section className="section-padding bg-bg-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Our Promise</p>
              <h2 className="mt-3 font-heading text-4xl lg:text-5xl font-bold text-white">
                Experience. Expertise. Excellence.
              </h2>
              <p className="mt-6 text-xl text-text-on-dark-muted leading-relaxed">
                Three words that define everything we do at VARITE. They represent our 25-year track record of enterprise delivery, our deep technical specialization across 10+ domains, and our relentless pursuit of quality in every engagement.
              </p>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { word: "Experience", desc: "25+ years serving the world's most demanding enterprises." },
                  { word: "Expertise", desc: "350+ consultants with deep domain-specific technical skills." },
                  { word: "Excellence", desc: "Consistent delivery quality that builds lasting client trust." },
                ].map((item) => (
                  <div key={item.word} className="bg-bg-dark-secondary rounded-xl p-6 border border-border-dark">
                    <h3 className="font-heading text-xl font-bold text-brand-red">{item.word}</h3>
                    <p className="mt-2 text-sm text-text-on-dark-muted">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-text-primary">
              Learn More About VARITE
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/about/our-story" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-navy text-white font-semibold hover:bg-brand-navy/90 transition-all">
                Read Our Story <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/excellence/clients" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-brand-navy text-brand-navy font-semibold hover:bg-brand-navy hover:text-white transition-all">
                View Our Clients
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-red text-white font-semibold hover:bg-brand-red/90 transition-all">
                Contact Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
