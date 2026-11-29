import ShowcaseCard from "@/components/sections/ShowcaseCard";
import { AureliaPage, OrbitPage } from "@/components/sections/WebShowcase";
import BrowserBar from "@/components/sections/BrowserBar";

const SITES = [
  { page: <AureliaPage />, eyebrow: "E-commerce storefront", title: "Retail store we built", url: "auraliving.com" },
  { page: <OrbitPage />, eyebrow: "Health platform", title: "Telehealth site we shipped", url: "vitalis.health" },
];

export default function WebPage({
  index = 0,
  height = 300,
  frameHeight,
}: {
  index?: number;
  height?: number;
  frameHeight?: number;
}) {
  const slot = SITES[index % SITES.length];

  return (
    <ShowcaseCard
      eyebrow={slot.eyebrow}
      title={slot.title}
      height={height}
      frameHeight={frameHeight}
      duration={80}
      frameClassName="rounded-2xl border border-slate-200 bg-white"
      top={<BrowserBar url={slot.url} />}
    >
      {slot.page}
    </ShowcaseCard>
  );
}
