import { ReactNode } from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  titleAccent,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="relative bg-bg-dark overflow-hidden pt-40 pb-20 lg:pt-48 lg:pb-28">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-brand-navy/40" />
        <svg
          className="absolute bottom-0 left-0 w-full h-48 text-brand-navy/10"
          viewBox="0 0 1440 192"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <polygon points="0,192 720,0 1440,192" />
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

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-red mb-4">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
            {title}
            {titleAccent && (
              <>
                {" "}
                <span className="text-brand-red">{titleAccent}</span>
              </>
            )}
          </h1>
          {description && (
            <p className="mt-6 text-xl text-text-on-dark-muted leading-relaxed max-w-2xl">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-16 bg-bg-primary"
        style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
      />
    </section>
  );
}
