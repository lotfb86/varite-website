import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact VARITE for technology consulting, IT staffing, or virtual team solutions. Offices in San Jose, London, Toronto, Dubai, and India. Call +1 408 977 0700.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
