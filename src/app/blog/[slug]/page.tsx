import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const posts: Record<
  string,
  { title: string; category: string; date: string; readTime: string; content: string[] }
> = {
  "ai-ml-enterprise-2025": {
    title: "AI & Machine Learning in the Enterprise: What's Changed in 2025",
    category: "AI & Machine Learning",
    date: "March 5, 2025",
    readTime: "8 min read",
    content: [
      "The enterprise AI landscape has undergone a fundamental shift. What was once a collection of experimental proof-of-concept projects has matured into production-grade deployments that drive measurable business outcomes. Fortune 1000 companies are no longer asking whether to adopt AI — they are asking how to scale it.",
      "Generative AI has moved from novelty to operational necessity. Enterprises are deploying large language models for code generation, document processing, customer support automation, and knowledge management. The key differentiator is no longer access to models — it is the ability to fine-tune, deploy, and monitor them within existing enterprise infrastructure.",
      "MLOps has emerged as a critical discipline. Organizations that invested early in ML pipeline automation, model versioning, and continuous monitoring are seeing 3-5x faster time-to-production compared to those still managing models manually. The tooling ecosystem — from feature stores to model registries — has matured significantly.",
      "Data engineering remains the bottleneck. Even the most sophisticated models are only as good as the data they consume. Enterprises are investing heavily in data quality, governance, and real-time streaming architectures to feed their AI systems with reliable, timely information.",
      "The talent gap persists but is evolving. While demand for ML engineers remains strong, the most critical shortage is in professionals who can bridge the gap between data science and production engineering — MLOps engineers, AI platform architects, and technical leads who understand both the algorithms and the infrastructure.",
      "VARITE has been at the forefront of this transformation, providing AI/ML talent and consulting services to enterprises navigating this evolution. Our consultants bring hands-on experience with TensorFlow, PyTorch, NLP, computer vision, and enterprise MLOps platforms.",
    ],
  },
  "offshore-development-team-guide": {
    title: "Building an Offshore Development Team: The Complete Enterprise Guide",
    category: "Virtual Teams",
    date: "February 20, 2025",
    readTime: "12 min read",
    content: [
      "Building an offshore development team is one of the most impactful decisions an enterprise technology leader can make. Done right, it provides access to exceptional talent, significant cost optimization, and the ability to scale engineering capacity rapidly. Done wrong, it leads to communication breakdowns, quality issues, and hidden costs that negate any savings.",
      "The foundation of a successful offshore engagement is choosing the right model. Dedicated teams — where engineers work full-time and exclusively on your projects — consistently outperform shared-resource models. The dedicated model builds institutional knowledge, team cohesion, and accountability that shared models cannot match.",
      "Location selection matters more than most companies realize. India remains the dominant destination for offshore development, with deep talent pools in Bengaluru, Hyderabad, Pune, and the Delhi NCR region. Each hub has distinct specializations — Bengaluru leads in product engineering and AI/ML, while Delhi NCR excels in enterprise Java, .NET, and system integration.",
      "Time zone management is not optional — it is strategic. The most successful offshore teams maintain a minimum of four hours of daily overlap with their onshore counterparts. This overlap window is used for standups, code reviews, and collaborative problem-solving. The remaining hours are used for focused, uninterrupted development.",
      "IP protection and security must be built into the engagement from day one. This means comprehensive NDAs, secure development environments with controlled access, VPN-only connectivity, and regular security audits. Reputable offshore partners like VARITE provide enterprise-grade security infrastructure as standard.",
      "VARITE has operated offshore development centers in India for over 15 years, building and managing dedicated teams for Fortune 1000 clients. Our proven delivery model handles recruitment, infrastructure, HR, and team management — allowing our clients to focus on product strategy and engineering leadership.",
    ],
  },
  "cybersecurity-staffing-trends": {
    title: "The Cybersecurity Talent Gap: Staffing Strategies That Work",
    category: "Cybersecurity",
    date: "February 8, 2025",
    readTime: "10 min read",
    content: [
      "The cybersecurity talent shortage has reached critical levels. With an estimated 3.5 million unfilled positions globally and attack surfaces expanding faster than ever, enterprises face an existential staffing challenge. The question is no longer whether you can find cybersecurity talent — it is how you compete for the talent that exists.",
      "Traditional hiring approaches are failing. Posting job descriptions and waiting for applications yields diminishing returns in a market where qualified candidates receive multiple offers within days. The most effective enterprises are adopting proactive, multi-channel talent strategies.",
      "Contract and contract-to-hire models have become essential tools. They allow enterprises to bring in specialized expertise quickly — for incident response, compliance audits, or SIEM implementations — while evaluating candidates for potential permanent roles. This approach reduces hiring risk while maintaining operational momentum.",
      "Upskilling and cross-training existing IT staff into security roles is an underutilized strategy. Many network engineers, system administrators, and developers have transferable skills that, with targeted certification training (CISSP, CEH, CompTIA Security+), can address mid-level security staffing gaps.",
      "Managed security service partnerships complement direct hiring. By partnering with staffing firms that specialize in cybersecurity talent, enterprises gain access to pre-vetted candidates and market intelligence that accelerates hiring timelines from months to weeks.",
      "VARITE's cybersecurity staffing practice places SOC analysts, security engineers, penetration testers, and CISOs with Fortune 1000 clients. Our recruiters specialize in security talent and maintain a vetted network of professionals with active clearances and current certifications.",
    ],
  },
  "it-staffing-best-practices": {
    title: "IT Staffing in a Tight Market: 5 Strategies for Enterprise Hiring Managers",
    category: "Staffing",
    date: "January 25, 2025",
    readTime: "7 min read",
    content: [
      "The technology talent market remains one of the most competitive in history. Enterprise hiring managers face longer time-to-fill, higher compensation demands, and increased competition from startups and remote-first companies. Success requires a fundamentally different approach to talent acquisition.",
      "Strategy 1: Speed is your greatest competitive advantage. The best candidates are off the market within 10 days. Enterprises that can compress their interview-to-offer process from weeks to days win the talent wars. This means pre-approved compensation ranges, streamlined interview panels, and decision-making authority delegated to hiring managers.",
      "Strategy 2: Leverage contract-to-hire as a strategic tool. In a market where candidates are cautious about permanent commitments and employers want to evaluate cultural fit, contract-to-hire creates a low-risk path for both parties. Top staffing partners like VARITE can present qualified candidates within days rather than weeks.",
      "Strategy 3: Invest in employer brand. Candidates research companies extensively before applying. Your Glassdoor rating, LinkedIn presence, tech blog, and conference visibility all influence whether top talent considers your opportunities. The investment in employer branding pays dividends in reduced time-to-fill and higher offer acceptance rates.",
      "Strategy 4: Build relationships with specialized staffing partners. Generalist recruiting firms lack the technical depth to evaluate candidates for specialized roles. Partners with deep domain expertise — in AI/ML, cybersecurity, cloud, or data engineering — deliver higher-quality candidates and faster placements.",
      "Strategy 5: Think globally. The shift to remote and hybrid work has expanded the talent pool beyond your local market. Enterprises that embrace distributed teams, whether through remote domestic hiring or offshore development centers, access talent that would otherwise be unavailable.",
    ],
  },
  "cloud-migration-enterprise": {
    title: "Enterprise Cloud Migration: Lessons from Fortune 500 Transformations",
    category: "Cloud",
    date: "January 10, 2025",
    readTime: "9 min read",
    content: [
      "Enterprise cloud migration is rarely a single project — it is a multi-year transformation that touches every aspect of technology operations. After supporting Fortune 500 companies through large-scale migrations to AWS, Azure, and GCP, several patterns have emerged that separate successful transformations from costly false starts.",
      "The biggest lesson: migration is not a technology problem, it is an organizational problem. The technical challenges of moving workloads to the cloud are well-understood. The real obstacles are organizational — governance models, team structures, skill gaps, and the cultural shift from managing infrastructure to managing services.",
      "Lift-and-shift is not a strategy — it is a starting point. While rehosting legacy applications in the cloud can deliver quick wins on infrastructure costs, the real value comes from re-architecting for cloud-native patterns. Enterprises that plan for eventual modernization from the outset avoid the technical debt of running legacy architectures on cloud infrastructure.",
      "Cloud economics are counterintuitive. Many enterprises expect immediate cost savings from migration, only to discover that cloud costs exceed their on-premises baseline in the first year. This is normal and expected. The savings come from optimization — right-sizing instances, leveraging reserved capacity, implementing auto-scaling, and eliminating unused resources.",
      "Skills are the long-term bottleneck. Even after successful migration, enterprises need ongoing cloud engineering expertise for optimization, security, cost management, and platform evolution. Building internal cloud centers of excellence, supplemented by specialized consulting partners, ensures sustained operational maturity.",
      "VARITE provides cloud migration consulting and engineering talent across AWS, Azure, and GCP. Our consultants have supported enterprise-scale migrations involving thousands of workloads, petabytes of data, and complex hybrid architectures.",
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.content[0].substring(0, 155) + "...",
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    return (
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h1 className="font-heading text-4xl font-bold text-text-primary">
            Post Not Found
          </h1>
          <Link
            href="/blog"
            className="mt-6 inline-flex items-center gap-2 text-brand-navy-light font-medium"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Article Header */}
      <section className="relative bg-bg-dark overflow-hidden pt-40 pb-16 lg:pt-48 lg:pb-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-brand-navy/40" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-text-on-dark-muted hover:text-white transition-colors text-sm mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-block px-3 py-1 text-sm rounded-full bg-brand-red/20 text-brand-red font-medium">
              {post.category}
            </span>
            <span className="text-sm text-text-on-dark-muted flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" /> {post.date}
            </span>
            <span className="text-sm text-text-on-dark-muted flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.15]">
            {post.title}
          </h1>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-bg-primary"
          style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
        />
      </section>

      {/* Article Body */}
      <article className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="prose prose-lg max-w-none">
              {post.content.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-text-secondary leading-relaxed mb-6 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </AnimatedSection>

          {/* CTA */}
          <AnimatedSection delay={200}>
            <div className="mt-16 bg-bg-secondary rounded-2xl p-8 lg:p-10 border border-border">
              <h2 className="font-heading text-2xl font-bold text-text-primary">
                Need help with {post.category.toLowerCase()}?
              </h2>
              <p className="mt-3 text-text-secondary">
                VARITE&apos;s consultants bring deep enterprise expertise in{" "}
                {post.category.toLowerCase()}. Talk to our team about your
                requirements.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-red text-white font-semibold hover:bg-brand-red/90 transition-all"
              >
                Get in Touch <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </AnimatedSection>

          {/* Back to blog */}
          <div className="mt-12 pt-8 border-t border-border">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-brand-navy-light font-medium hover:text-brand-navy transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> All Articles
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
