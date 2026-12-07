import { getServicePage, servicePages, siteConfig } from "@/config/site";

export default function ServiceJsonLd({ slug }: { slug?: string }) {
  let serviceJsonLd: Record<string, unknown>;

  if (slug) {
    const service = getServicePage(slug);
    if (!service) return null;
    const serviceUrl = new URL(`/services/${slug}`, siteConfig.url).toString();
    serviceJsonLd = {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.description,
      url: serviceUrl,
      serviceType: service.title,
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: "Worldwide",
    };
  } else {
    serviceJsonLd = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${siteConfig.name} Services`,
      url: new URL("/services", siteConfig.url).toString(),
      itemListElement: servicePages.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        url: new URL(`/services/${service.slug}`, siteConfig.url).toString(),
      })),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
