import ServiceDetail from "@/components/sections/ServiceDetail";
import ServiceFramework from "@/components/sections/ServiceFramework";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata = createPageMetadata({
  title: "Fonder Digital | Backend & API Development",
  description:
    "Design and build the backend of your product: reliable APIs, data models, authentication, and integrations with Node.js, PHP Laravel, or Java — shipped through tested, reviewed increments.",
  path: "/services/backend-development",
});

export default function BackendDevelopmentPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Backend Development", path: "/services/backend-development" },
        ]}
      />
      <ServiceJsonLd slug="backend-development" />
      <ServiceDetail slug="backend-development">
        <ServiceFramework slug="backend-development" />
      </ServiceDetail>
    </>
  );
}
