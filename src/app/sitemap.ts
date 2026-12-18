import type { MetadataRoute } from "next";
import { caseStudies, servicePages, siteConfig } from "@/config/site";
import { techDetails } from "@/config/technologies";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const routes = ["", "/about", "/career", "/services", "/technology", "/work", "/contact", "/privacy", "/terms"];

  return [
    ...routes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...servicePages.map((service) => ({
      url: `${base}/services/${service.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...techDetails.map((tech) => ({
      url: `${base}/technologies/${tech.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...caseStudies.map((study) => ({
      url: `${base}/case-studies/${study.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
