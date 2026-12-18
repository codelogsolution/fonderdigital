import dynamic from "next/dynamic";
import ServiceDetail from "@/components/sections/ServiceDetail";
import { ShowcaseFallback } from "@/components/sections/ShowcaseCard";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import ServiceFramework from "@/components/sections/ServiceFramework";

const WebShowcase = dynamic(() => import("@/components/sections/WebShowcase"), {
  loading: () => <ShowcaseFallback cards={2} height={520} />,
});

export const metadata = createPageMetadata({
  title: "Fonder Digital | Web Application Development",
  description:
    "Fonder Digital develops responsive, scalable web applications designed to improve user experiences and support business growth.",
  path: "/services/web-dev",
});

export default function WebDevPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Web Development", path: "/services/web-dev" }]} />
      <ServiceJsonLd slug="web-dev" />
      <ServiceDetail slug="web-dev">
        <WebShowcase />
        <ServiceFramework slug="web-dev" />
      </ServiceDetail>
    </>
  );
}
