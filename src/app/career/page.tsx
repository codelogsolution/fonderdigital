import { createPageMetadata } from "@/config/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import CareerPageClient from "@/components/sections/CareerPageClient";
import { getRequestCountryCode } from "@/lib/requestCountry";

export const metadata = createPageMetadata({
  title: "Careers at Fonder Digital | Join Our Team",
  description:
    "Explore open roles at Fonder Digital — an AI and software development studio. Apply in under two minutes and get a personal response from a senior team member within 3 business days.",
  path: "/career",
});

type PageProps = {
  searchParams: Promise<{ job?: string }>;
};

export default async function CareerPage({ searchParams }: PageProps) {
  const { job } = await searchParams;
  const jobSlug = typeof job === "string" ? job : undefined;
  const defaultCountryCode = await getRequestCountryCode();

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/career" },
        ]}
      />
      <CareerPageClient
        jobSlug={jobSlug}
        defaultCountryCode={defaultCountryCode}
      />
    </>
  );
}
