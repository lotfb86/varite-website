import type { Metadata } from "next";
import { Outfit, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://varite.com"),
  title: {
    default: "VARITE | Enterprise Technology Consulting & Staffing Since 2000",
    template: "%s | VARITE",
  },
  description:
    "VARITE delivers enterprise technology consulting, IT staffing, and offshore development solutions to Fortune 1000 companies. 25+ years of experience across USA, UK, Canada, UAE & India.",
  keywords: [
    "IT consulting",
    "technology staffing",
    "IT staffing company",
    "enterprise technology consulting",
    "software development services",
    "offshore development",
    "virtual teams",
    "cybersecurity consulting",
    "AI ML consulting",
    "San Jose IT staffing",
  ],
  authors: [{ name: "VARITE INC." }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://varite.com",
    siteName: "VARITE",
    title: "VARITE | Enterprise Technology Consulting & Staffing Since 2000",
    description:
      "VARITE delivers enterprise technology consulting, IT staffing, and offshore development solutions to Fortune 1000 companies worldwide.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "VARITE - Enterprise Technology Consulting & Staffing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VARITE | Enterprise Technology Consulting & Staffing",
    description:
      "Fortune 1000 trusted technology consulting & staffing. 25+ years, 350+ consultants, global delivery.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "VARITE INC.",
  url: "https://varite.com",
  logo: "https://varite.com/icon.svg",
  description:
    "Enterprise technology consulting, IT staffing, and offshore development solutions serving Fortune 1000 companies since 2000.",
  foundingDate: "2000",
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 350,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "1871 The Alameda, Suite 120",
    addressLocality: "San Jose",
    addressRegion: "CA",
    postalCode: "95126",
    addressCountry: "US",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-408-977-0700",
    contactType: "sales",
    email: "contact@varite.com",
    availableLanguage: "English",
  },
  sameAs: ["https://www.linkedin.com/company/varite"],
  areaServed: ["US", "CA", "GB", "AE", "IN"],
  knowsAbout: [
    "Software Development",
    "IT Staffing",
    "Artificial Intelligence",
    "Cybersecurity",
    "Cloud Computing",
    "Data Engineering",
    "Mobile Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${ibmPlexSans.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
