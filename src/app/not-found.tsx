import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-bg-dark overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-brand-navy/40" />
        <svg
          className="absolute bottom-0 left-0 w-full h-64 text-brand-navy/10"
          viewBox="0 0 1440 256"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <polygon points="0,256 720,0 1440,256" />
        </svg>
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="font-heading text-[10rem] lg:text-[14rem] font-bold text-brand-red/20 leading-none select-none">
          404
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white -mt-8">
          Page Not Found
        </h1>
        <p className="mt-4 text-xl text-text-on-dark-muted max-w-lg mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl"
          >
            <Home className="h-5 w-5" /> Go Home
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all"
          >
            Explore Services <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
