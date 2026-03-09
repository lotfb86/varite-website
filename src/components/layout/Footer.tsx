import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ArrowUpRight,
} from "lucide-react";

const footerNav = {
  services: [
    { name: "Technology Consulting", href: "/services/technology-consulting" },
    { name: "Staffing Solutions", href: "/services/staffing-solutions" },
    { name: "Virtual Teams", href: "/services/virtual-teams" },
  ],
  company: [
    { name: "Our Story", href: "/about/our-story" },
    { name: "Vision & Mission", href: "/about/vision-mission" },
    { name: "Our Clients", href: "/excellence/clients" },
    { name: "Awards", href: "/excellence/awards" },
  ],
  resources: [
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
};

const offices = [
  { city: "San Jose", country: "USA (HQ)" },
  { city: "London", country: "UK" },
  { city: "Toronto", country: "Canada" },
  { city: "Dubai", country: "UAE" },
  { city: "Gurugram", country: "India" },
  { city: "Bengaluru", country: "India" },
];

export default function Footer() {
  return (
    <footer className="bg-bg-dark text-text-on-dark" role="contentinfo">
      {/* CTA Banner */}
      <div className="border-b border-border-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-white">
                Ready to accelerate your technology goals?
              </h2>
              <p className="mt-3 text-lg text-text-on-dark-muted max-w-2xl">
                Connect with our team to discuss how VARITE can support your
                technology consulting, staffing, or offshore development needs.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg
                hover:bg-brand-red/90 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Start the Conversation
              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" aria-label="VARITE Home">
              <span className="font-heading text-3xl font-bold tracking-tight">
                <span className="text-white">VARIT</span>
                <span className="text-brand-red">E</span>
              </span>
            </Link>
            <p className="mt-4 text-text-on-dark-muted leading-relaxed max-w-sm">
              Enterprise technology consulting and staffing solutions serving
              Fortune 1000 companies since 2000. Experience. Expertise.
              Excellence.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="mailto:contact@varite.com"
                className="flex items-center gap-2 text-text-on-dark-muted hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 flex-shrink-0" />
                contact@varite.com
              </a>
              <a
                href="tel:+14089770700"
                className="flex items-center gap-2 text-text-on-dark-muted hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 flex-shrink-0" />
                +1 408 977 0700
              </a>
              <div className="flex items-start gap-2 text-text-on-dark-muted">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>1871 The Alameda, Suite 120, San Jose, CA 95126</span>
              </div>
            </div>
            <div className="mt-6">
              <a
                href="https://www.linkedin.com/company/varite"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow VARITE on LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-bg-dark-secondary text-text-on-dark-muted hover:text-white hover:bg-brand-navy-light transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNav.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-text-on-dark-muted hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNav.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-text-on-dark-muted hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Global Presence */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Resources
            </h3>
            <ul className="mt-4 space-y-3">
              {footerNav.resources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-text-on-dark-muted hover:text-white transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Global Offices
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {offices.map((office) => (
                <span
                  key={office.city}
                  className="inline-block px-2.5 py-1 text-xs rounded-md bg-bg-dark-secondary text-text-on-dark-muted"
                >
                  {office.city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-border-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-on-dark-muted">
            <p className="text-text-on-dark-muted">&copy; {new Date().getFullYear()} VARITE INC. All rights reserved.</p>
            <p className="text-text-on-dark-muted">
              Experience &middot; Expertise &middot; Excellence
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
