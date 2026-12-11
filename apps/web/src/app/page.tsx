import type { Metadata } from "next";
import { CallToAction } from "@/components/home/CallToAction";
import { Flexibility } from "@/components/home/Flexibility";
import { Hero } from "@/components/home/Hero";
import { Importance } from "@/components/home/Importance";
import { Workflow } from "@/components/home/Workflow";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        // "<" is escaped so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Workflow />
      <Importance />
      <Flexibility />
      <CallToAction />
    </main>
  );
}
