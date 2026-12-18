import dynamic from "next/dynamic";
import ServiceDetail from "@/components/sections/ServiceDetail";
import { ShowcaseFallback } from "@/components/sections/ShowcaseCard";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import ServiceFramework from "@/components/sections/ServiceFramework";
import SocialMediaSection from "@/components/sections/SocialMediaSection";

const ServicePreview = dynamic(() => import("@/components/sections/ServicePreview"), {
  loading: () => <ShowcaseFallback cards={3} height={510} />,
});

export const metadata = createPageMetadata({
  title: "Fonder Digital | Performance Marketing Services",
  description:
    "Reach the right audience and improve campaign results with Fonder Digital's paid media strategy, conversion-focused creative, social media marketing, and performance optimization.",
  path: "/services/marketing",
});

export default function MarketingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Digital Marketing", path: "/services/marketing" }]} />
      <ServiceJsonLd slug="marketing" />
      <ServiceDetail slug="marketing">
        <ServicePreview slug="marketing" />
        <SocialMediaSection />
        <ServiceFramework slug="marketing" />
      </ServiceDetail>
    </>
  );
}
