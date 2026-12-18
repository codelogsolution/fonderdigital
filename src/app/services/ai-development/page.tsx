import type { Metadata } from "next";
import AIEngineeringPage from "@/components/sections/AIEngineeringPage";
import ServiceFramework from "@/components/sections/ServiceFramework";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata: Metadata = createPageMetadata({
  title: "Fonder Digital AI Development Services",
  description:
    "Build smarter products with custom AI solutions. Fonder Digital helps businesses apply artificial intelligence to real-world challenges.",
  path: "/services/ai-development",
});

export default function AIDevelopmentPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "AI Chatbot & RAG Development", path: "/services/ai-development" }]} />
      <ServiceJsonLd slug="ai-development" />
      <AIEngineeringPage />
      <ServiceFramework slug="ai-development" />
    </>
  );
}
