import dynamic from "next/dynamic";
import ServiceDetail from "@/components/sections/ServiceDetail";
import { ShowcaseFallback } from "@/components/sections/ShowcaseCard";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import ServiceFramework from "@/components/sections/ServiceFramework";

const ServicePreview = dynamic(() => import("@/components/sections/ServicePreview"), {
  loading: () => <ShowcaseFallback cards={3} height={510} />,
});

export const metadata = createPageMetadata({
  title: "Fonder Digital | SEO & Growth Services",
  description:
    "Improve search visibility and attract qualified traffic with strategic SEO, content planning and data-led growth. Contact Fonder Digital today!",
  path: "/services/seo",
});

export default function SeoPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "SEO & Growth", path: "/services/seo" }]} />
      <ServiceJsonLd slug="seo" />
      <ServiceDetail slug="seo">
        <ServicePreview slug="seo" />
        <ServiceFramework slug="seo" />
      </ServiceDetail>
    </>
  );
}
