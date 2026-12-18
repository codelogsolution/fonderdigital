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
  title: "Fonder Digital | UI/UX & Product Design Services",
  description:
    "Design intuitive digital experiences with user-focused research, interface design and product thinking from Fonder Digital for websites and applications.",
  path: "/services/branding",
});

export default function BrandingPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Branding & Design", path: "/services/branding" }]} />
      <ServiceJsonLd slug="branding" />
      <ServiceDetail slug="branding">
        <ServicePreview slug="branding" />
        <ServiceFramework slug="branding" />
      </ServiceDetail>
    </>
  );
}
