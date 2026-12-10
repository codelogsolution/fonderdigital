import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getServicePreviewCopy, getServicePreviewItems } from "@/config/site";
import SectionHeader from "@/components/sections/SectionHeader";
import ShowcaseCard from "@/components/sections/ShowcaseCard";
import DemoBar from "./DemoBar";
import DemoScreen from "./ServiceDemoScreen";

export default function ServicePreview({ slug }: { slug: string }) {
  const items = getServicePreviewItems(slug);
  const copy = getServicePreviewCopy(slug);
  if (!items.length) return null;

  return (
    <section
      aria-labelledby={`${slug}-previews`}
      className="relative overflow-hidden py-9 sm:py-9 lg:py-12.5"
    >
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 h-72 w-180 -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id={`${slug}-previews`}
          align="center"
          eyebrow={copy.eyebrow}
          title={copy.heading}
          accent={copy.accent}
          lede={copy.description}
        />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8 xl:grid-cols-3">
          {items.map((item) => (
            <ShowcaseCard
              key={item.id}
              eyebrow={item.subtitle}
              title={item.title}
              note={copy.cardNote}
              duration={52}
              height={510}
              frameClassName="border border-slate-700/60 bg-[#0b0d14] text-white"
              contentClassName="bg-[#10131d]"
              top={<DemoBar item={item} />}
            >
              <DemoScreen item={item} />
            </ShowcaseCard>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Start your project{" "}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <p className="mt-10 text-center text-xs text-muted">
          Delivered work — real products we've built and shipped.
        </p>
      </div>
    </section>
  );
}
