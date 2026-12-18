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
  title: "Fonder Digital | Content & Copywriting Services",
  description:
    "Create clear, persuasive content that strengthens your brand, engages audiences and supports SEO, campaigns and business goals. Contact Fonder Digital today!",
  path: "/services/content",
});

export default function ContentPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Content & Copywriting", path: "/services/content" }]} />
      <ServiceJsonLd slug="content" />
      <ServiceDetail slug="content">
        <ServicePreview slug="content" />
        <ServiceFramework slug="content" />
      </ServiceDetail>
    </>
  );
}
