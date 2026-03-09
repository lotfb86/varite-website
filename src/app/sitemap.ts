import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://varite.com";
  const now = new Date();

  return [
    { url: baseUrl, lastModified: now, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/services/technology-consulting`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/staffing-solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/services/virtual-teams`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about/our-story`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${baseUrl}/about/vision-mission`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/excellence/clients`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/excellence/awards`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${baseUrl}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.9 },
  ];
}
