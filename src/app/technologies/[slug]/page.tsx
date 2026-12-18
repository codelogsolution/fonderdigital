import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TechDetailPage from "@/components/sections/TechDetailPage";
import { createPageMetadata } from "@/config/seo";
import { getTechDetail, techDetails } from "@/config/technologies";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return techDetails.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechDetail(slug);
  if (!tech) return {};
  return createPageMetadata({
    title: `Fonder Digital | ${tech.name} — ${tech.category}`,
    description: tech.tagline,
    path: `/technologies/${tech.slug}`,
  });
}

export default async function TechnologyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tech = getTechDetail(slug);
  if (!tech) notFound();
  return <TechDetailPage slug={tech.slug} />;
}
