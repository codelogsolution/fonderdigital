import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CallToAction from "@/components/sections/CallToAction";
import CaseStudyDetail from "@/components/sections/CaseStudyDetail";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { caseStudies, getCaseStudy } from "@/config/site";
import { createPageMetadata } from "@/config/seo";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return createPageMetadata({
    title: `${study.title} | Case Study`,
    description: study.summary,
    path: `/case-studies/${study.slug}` as `/${string}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) {
    notFound();
    return null;
  }

  const index = caseStudies.findIndex((s) => s.slug === study.slug);
  const prev = caseStudies[(index - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ]}
      />
      <CaseStudyDetail study={study} prev={prev} next={next} />
      <CallToAction secondaryLabel="Start a similar project" secondaryHref="/contact" />
    </>
  );
}
