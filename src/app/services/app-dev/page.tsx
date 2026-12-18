import dynamic from "next/dynamic";
import ServiceDetail from "@/components/sections/ServiceDetail";
import { ShowcaseFallback } from "@/components/sections/ShowcaseCard";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";
import ServiceFramework from "@/components/sections/ServiceFramework";

const AppShowcase = dynamic(() => import("@/components/sections/AppShowcase"), {
  loading: () => <ShowcaseFallback cards={3} height={520} />,
});

export const metadata = createPageMetadata({
  title: "Fonder Digital | Mobile App Development",
  description:
    "Build intuitive iOS and Android apps with Fonder Digital, from product planning and UI/UX to development and launch.",
  path: "/services/app-dev",
});

export default function AppDevPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "App Development", path: "/services/app-dev" }]} />
      <ServiceJsonLd slug="app-dev" />
      <ServiceDetail slug="app-dev">
        <AppShowcase />
        <ServiceFramework slug="app-dev" />
      </ServiceDetail>
    </>
  );
}
