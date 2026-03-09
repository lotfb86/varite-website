"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Send,
  CheckCircle2,
  Clock,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const offices = [
  {
    city: "San Jose, California",
    label: "Global Headquarters",
    address: "1871 The Alameda, Suite 120\nSan Jose, CA 95126",
    phone: "+1 408 977 0700",
    email: "contact@varite.com",
  },
  {
    city: "London",
    label: "UK Office",
    address: "United Kingdom",
    phone: null,
    email: "uk@varite.com",
  },
  {
    city: "Toronto",
    label: "Canada Office",
    address: "Canada",
    phone: null,
    email: "canada@varite.com",
  },
  {
    city: "Dubai",
    label: "UAE Office",
    address: "United Arab Emirates",
    phone: null,
    email: "uae@varite.com",
  },
  {
    city: "Gurugram",
    label: "India — Development Center",
    address: "Delhi NCR, India",
    phone: null,
    email: "india@varite.com",
  },
  {
    city: "Bengaluru",
    label: "India — Development Center",
    address: "Karnataka, India",
    phone: null,
    email: "india@varite.com",
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would submit to an API endpoint
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative bg-bg-dark overflow-hidden pt-40 pb-20 lg:pt-48 lg:pb-28">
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

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-red mb-4">
              Contact Us
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              Let&apos;s Start a{" "}
              <span className="text-brand-red">Conversation</span>
            </h1>
            <p className="mt-6 text-xl text-text-on-dark-muted leading-relaxed max-w-2xl">
              Whether you need technology consulting, staffing, or an offshore development team — our experts are ready to help.
            </p>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-16 bg-bg-primary"
          style={{ clipPath: "polygon(0 60%, 100% 0, 100% 100%, 0 100%)" }}
        />
      </section>

      {/* Contact Form + Info */}
      <section className="section-padding bg-bg-primary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="left">
                {submitted ? (
                  <div className="bg-white rounded-2xl p-12 border border-border text-center">
                    <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-6" />
                    <h2 className="font-heading text-3xl font-bold text-text-primary">
                      Thank You
                    </h2>
                    <p className="mt-4 text-lg text-text-secondary max-w-md mx-auto">
                      Your message has been received. A VARITE representative will contact you within one business day.
                    </p>
                    <Link
                      href="/"
                      className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-navy text-white font-semibold hover:bg-brand-navy/90 transition-all"
                    >
                      Return Home
                    </Link>
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-8 lg:p-10 border border-border">
                    <h2 className="font-heading text-2xl font-bold text-text-primary mb-6">
                      Send Us a Message
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-text-primary mb-2">
                            Full Name <span className="text-brand-red">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            required
                            value={formState.name}
                            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-navy-light focus:border-transparent transition-all"
                            placeholder="John Smith"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-text-primary mb-2">
                            Email Address <span className="text-brand-red">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formState.email}
                            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-navy-light focus:border-transparent transition-all"
                            placeholder="john@company.com"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="company" className="block text-sm font-medium text-text-primary mb-2">
                            Company
                          </label>
                          <input
                            type="text"
                            id="company"
                            value={formState.company}
                            onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-navy-light focus:border-transparent transition-all"
                            placeholder="Your Company"
                          />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-text-primary mb-2">
                            Phone
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            value={formState.phone}
                            onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-navy-light focus:border-transparent transition-all"
                            placeholder="+1 (408) 555-0100"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="service" className="block text-sm font-medium text-text-primary mb-2">
                          Service Interested In
                        </label>
                        <select
                          id="service"
                          value={formState.service}
                          onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-bg-secondary text-text-primary focus:outline-none focus:ring-2 focus:ring-brand-navy-light focus:border-transparent transition-all"
                        >
                          <option value="">Select a service...</option>
                          <option value="technology-consulting">Technology Consulting</option>
                          <option value="staffing">Staffing Solutions</option>
                          <option value="virtual-teams">Virtual Teams</option>
                          <option value="careers">Careers / Employment</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-text-primary mb-2">
                          Message <span className="text-brand-red">*</span>
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={5}
                          value={formState.message}
                          onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-bg-secondary text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-navy-light focus:border-transparent transition-all resize-none"
                          placeholder="Tell us about your project or requirements..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-red text-white font-semibold text-lg hover:bg-brand-red/90 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
                      >
                        <Send className="h-5 w-5" /> Send Message
                      </button>
                    </form>
                  </div>
                )}
              </AnimatedSection>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2">
              <AnimatedSection direction="right">
                <div className="space-y-6">
                  <div className="bg-brand-navy rounded-2xl p-8 text-white">
                    <h3 className="font-heading text-xl font-bold mb-6">Get in Touch</h3>
                    <div className="space-y-5">
                      <a href="mailto:contact@varite.com" className="flex items-center gap-3 text-text-on-dark-muted hover:text-white transition-colors">
                        <Mail className="h-5 w-5 flex-shrink-0" />
                        <span>contact@varite.com</span>
                      </a>
                      <a href="tel:+14089770700" className="flex items-center gap-3 text-text-on-dark-muted hover:text-white transition-colors">
                        <Phone className="h-5 w-5 flex-shrink-0" />
                        <span>+1 408 977 0700</span>
                      </a>
                      <div className="flex items-start gap-3 text-text-on-dark-muted">
                        <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                        <span>1871 The Alameda, Suite 120<br />San Jose, CA 95126</span>
                      </div>
                      <a
                        href="https://www.linkedin.com/company/varite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-text-on-dark-muted hover:text-white transition-colors"
                      >
                        <Linkedin className="h-5 w-5 flex-shrink-0" />
                        <span>Follow us on LinkedIn</span>
                      </a>
                    </div>
                  </div>

                  <div className="bg-bg-secondary rounded-2xl p-8 border border-border">
                    <div className="flex items-center gap-3 mb-4">
                      <Clock className="h-5 w-5 text-brand-red" />
                      <h3 className="font-heading text-lg font-semibold text-text-primary">Response Time</h3>
                    </div>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      We respond to all inquiries within one business day. For urgent staffing needs, call us directly at{" "}
                      <a href="tel:+14089770700" className="text-brand-navy-light font-medium hover:text-brand-navy transition-colors">
                        +1 408 977 0700
                      </a>.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Global Offices */}
      <section className="section-padding bg-bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-red">Global Offices</p>
              <h2 className="mt-3 font-heading text-3xl font-bold text-text-primary">Find Us Worldwide</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {offices.map((office, i) => (
              <AnimatedSection key={office.city} delay={i * 60}>
                <div className="bg-white rounded-xl p-6 border border-border hover:shadow-md transition-all">
                  <MapPin className="h-5 w-5 text-brand-red mb-3" />
                  <h3 className="font-heading text-lg font-semibold text-text-primary">{office.city}</h3>
                  <p className="text-sm text-brand-navy-light font-medium">{office.label}</p>
                  <p className="mt-2 text-sm text-text-muted whitespace-pre-line">{office.address}</p>
                  {office.phone && (
                    <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="mt-2 flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-navy transition-colors">
                      <Phone className="h-3.5 w-3.5" /> {office.phone}
                    </a>
                  )}
                  <a href={`mailto:${office.email}`} className="mt-1 flex items-center gap-1.5 text-sm text-text-secondary hover:text-brand-navy transition-colors">
                    <Mail className="h-3.5 w-3.5" /> {office.email}
                  </a>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
