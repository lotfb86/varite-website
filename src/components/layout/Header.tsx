"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Phone, Mail, Linkedin } from "lucide-react";

const navigation = [
  {
    name: "Services",
    href: "/services",
    children: [
      { name: "Technology Consulting", href: "/services/technology-consulting" },
      { name: "Staffing Solutions", href: "/services/staffing-solutions" },
      { name: "Virtual Teams", href: "/services/virtual-teams" },
    ],
  },
  {
    name: "About",
    href: "/about",
    children: [
      { name: "Our Story", href: "/about/our-story" },
      { name: "Vision & Mission", href: "/about/vision-mission" },
    ],
  },
  {
    name: "Excellence",
    href: "/excellence",
    children: [
      { name: "Our Clients", href: "/excellence/clients" },
      { name: "Awards", href: "/excellence/awards" },
    ],
  },
  { name: "Careers", href: "/careers" },
  { name: "Blog", href: "/blog" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white"
      }`}
    >
      {/* Top utility bar */}
      <div className="bg-bg-dark text-text-on-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-10 items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a
                href="mailto:contact@varite.com"
                className="flex items-center gap-1.5 text-text-on-dark-muted hover:text-white transition-colors"
              >
                <Mail className="h-3.5 w-3.5" />
                contact@varite.com
              </a>
              <a
                href="tel:+14089770700"
                className="flex items-center gap-1.5 text-text-on-dark-muted hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                +1 408 977 0700
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/company/varite"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VARITE on LinkedIn"
                className="text-text-on-dark-muted hover:text-white transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0" aria-label="VARITE Home">
            <div className="flex items-baseline">
              <span className="font-heading text-3xl font-bold tracking-tight">
                <span className="text-brand-navy">VARIT</span>
                <span className="text-brand-red">E</span>
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() =>
                  item.children && setActiveDropdown(item.name)
                }
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-4 py-2 text-[15px] font-medium transition-colors rounded-lg
                    text-text-primary hover:text-brand-navy hover:bg-bg-secondary`}
                >
                  {item.name}
                  {item.children && (
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        activeDropdown === item.name ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>

                {/* Dropdown */}
                {item.children && activeDropdown === item.name && (
                  <div className="absolute top-full left-0 pt-2 w-64 animate-fade-in">
                    <div className="rounded-xl bg-white shadow-xl border border-border p-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="block rounded-lg px-4 py-3 text-sm text-text-secondary hover:text-brand-navy hover:bg-bg-secondary transition-colors"
                        >
                          {child.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* CTA Button */}
            <Link
              href="/contact"
              className="ml-4 inline-flex items-center px-6 py-2.5 rounded-lg bg-brand-red text-white text-[15px] font-semibold
                hover:bg-brand-red/90 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Get a Consultation
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-text-primary hover:bg-bg-secondary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white animate-fade-in">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {navigation.map((item) => (
              <div key={item.name}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-text-primary hover:bg-bg-secondary transition-colors"
                  onClick={() => !item.children && setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
                {item.children && (
                  <div className="ml-4 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        className="block rounded-lg px-4 py-2.5 text-sm text-text-secondary hover:text-brand-navy hover:bg-bg-secondary transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Link
                href="/contact"
                className="block w-full text-center rounded-lg bg-brand-red text-white py-3 font-semibold hover:bg-brand-red/90 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get a Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
