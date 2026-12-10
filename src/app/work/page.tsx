import dynamic from "next/dynamic";
import PageHeader from "@/components/sections/PageHeader";
import WorkPortfolio from "@/components/sections/WorkPortfolio";
import WorkHighlights from "@/components/sections/WorkHighlights";
import CallToAction from "@/components/sections/CallToAction";
import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

const DeliveryShowcase = dynamic(
  () => import("@/components/sections/DeliveryShowcase"),
);

export const metadata = createPageMetadata({
  title: "Fonder Digital | Our Work | AI, Software & Digital Projects",
  description:
    "Explore Fonder Digital's projects, product builds and digital solutions across AI, custom software, web and mobile app development.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ]}
      />
      <PageHeader
        eyebrow="Selected work"
        title="Useful digital work,"
        accent="delivered with intent."
        description="A selection of the products and platforms we've built — from e-commerce storefronts to mobile apps, each designed and shipped end to end."
      />
      <WorkPortfolio />
      <WorkHighlights />
      <DeliveryShowcase />
      <CallToAction
        secondaryLabel="Get a free Quote"
        secondaryHref="/services"
      />
    </>
  );
}
