import ServiceDetail from "@/components/sections/ServiceDetail";
import ServiceFramework from "@/components/sections/ServiceFramework";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/seo/ServiceJsonLd";

export const metadata = createPageMetadata({
  title: "Fonder Digital | Custom Software Development",
  description:
    "Build custom software with the language and stack that fit your product — React, Angular, Flutter, PHP Laravel, Java, and Node.js, delivered through tested, reviewed increments.",
  path: "/services/custom-software",
});

export default function CustomSoftwarePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Custom Software", path: "/services/custom-software" },
        ]}
      />
      <ServiceJsonLd slug="custom-software" />
      <ServiceDetail slug="custom-software">
        <ServiceFramework slug="custom-software" />
      </ServiceDetail>
    </>
  );
}
