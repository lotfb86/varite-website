import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Blog — Technology Insights & Industry Trends",
  description:
    "Expert insights on enterprise technology, IT staffing trends, AI/ML, cybersecurity, offshore development, and digital transformation from VARITE's technology leaders.",
};

const posts = [
  {
    slug: "ai-ml-enterprise-2025",
    title: "AI & Machine Learning in the Enterprise: What's Changed in 2025",
    excerpt:
      "From generative AI to MLOps at scale — how Fortune 1000 companies are moving past experimentation into production-grade AI deployment.",
    category: "AI & Machine Learning",
    date: "March 5, 2025",
    readTime: "8 min read",
  },
  {
    slug: "offshore-development-team-guide",
    title: "Building an Offshore Development Team: The Complete Enterprise Guide",
    excerpt:
      "Best practices for building, managing, and scaling offshore development teams. Drawn from VARITE's 15 years of global delivery experience.",
    category: "Virtual Teams",
    date: "February 20, 2025",
    readTime: "12 min read",
  },
  {
    slug: "cybersecurity-staffing-trends",
    title: "The Cybersecurity Talent Gap: Staffing Strategies That Work",
    excerpt:
      "With 3.5 million unfilled cybersecurity positions globally, how are enterprises attracting and retaining security talent? Proven strategies from the front lines.",
    category: "Cybersecurity",
    date: "February 8, 2025",
    readTime: "10 min read",
  },
  {
    slug: "it-staffing-best-practices",
    title: "IT Staffing in a Tight Market: 5 Strategies for Enterprise Hiring Managers",
    excerpt:
      "The technology talent market is more competitive than ever. Here are five proven strategies for enterprise hiring managers to attract and retain top technical talent.",
    category: "Staffing",
    date: "January 25, 2025",
    readTime: "7 min read",
  },
  {
    slug: "cloud-migration-enterprise",
    title: "Enterprise Cloud Migration: Lessons from Fortune 500 Transformations",
    excerpt:
      "Key insights and common pitfalls from large-scale cloud migration projects. What we've learned helping enterprises move mission-critical workloads to AWS, Azure, and GCP.",
    category: "Cloud",
    date: "January 10, 2025",
    readTime: "9 min read",
  },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Technology Insights &"
        titleAccent="Industry Trends"
        description="Expert perspectives on enterprise technology, staffing trends, and digital transformation from VARITE's leadership and technical teams."
      />

      {/* Blog Posts */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <AnimatedSection>
            <Link
              href={`/blog/${posts[0].slug}`}
              className="group block bg-white rounded-2xl border border-border hover:border-brand-navy-light/30 hover:shadow-xl transition-all overflow-hidden"
            >
              <div className="p-8 lg:p-12">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-block px-3 py-1 text-sm rounded-full bg-brand-red/10 text-brand-red font-medium">
                    {posts[0].category}
                  </span>
                  <span className="text-sm text-text-muted flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {posts[0].date}
                  </span>
                  <span className="text-sm text-text-muted flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {posts[0].readTime}
                  </span>
                </div>
                <h2 className="font-heading text-3xl lg:text-4xl font-bold text-text-primary group-hover:text-brand-navy transition-colors">
                  {posts[0].title}
                </h2>
                <p className="mt-4 text-lg text-text-secondary leading-relaxed max-w-3xl">
                  {posts[0].excerpt}
                </p>
                <div className="mt-6 flex items-center gap-2 text-brand-navy-light font-semibold group-hover:text-brand-navy transition-colors">
                  Read article <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </AnimatedSection>

          {/* Post Grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.slice(1).map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 80}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block h-full bg-white rounded-2xl p-8 border border-border hover:border-brand-navy-light/30 hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-block px-2.5 py-0.5 text-xs rounded-full bg-brand-navy/5 text-brand-navy font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-text-muted">{post.date}</span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-text-primary group-hover:text-brand-navy transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-text-secondary text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-3 text-sm">
                    <span className="text-text-muted flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {post.readTime}
                    </span>
                    <span className="text-brand-navy-light font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Read more <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="bg-brand-navy rounded-2xl p-12 lg:p-16 text-center">
              <h2 className="font-heading text-3xl font-bold text-white">
                Stay Ahead of the Curve
              </h2>
              <p className="mt-4 text-lg text-text-on-dark-muted max-w-2xl mx-auto">
                Subscribe to VARITE&apos;s insights newsletter for enterprise technology trends, staffing market updates, and expert perspectives delivered monthly.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent"
                />
                <button className="px-6 py-3 rounded-lg bg-brand-red text-white font-semibold hover:bg-brand-red/90 transition-all">
                  Subscribe
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
