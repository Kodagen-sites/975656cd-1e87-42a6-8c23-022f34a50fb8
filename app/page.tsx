import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ValueProp from "@/components/sections/ValueProp";
import Services from "@/components/sections/Services";
import Showcase from "@/components/sections/Showcase";
import TypeStatement from "@/components/sections/TypeStatement";
import MarqueeBand from "@/components/sections/Marquee";
import Process from "@/components/sections/Process";
import Cta from "@/components/sections/Cta";
import { buildMeta, organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Clothing, considered",
  description:
    "Womenswear from a Paris atelier, made in measured runs. Lookbook, atelier commissions, and the archive — translated each season.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <Hero />
      <ValueProp />
      <MarqueeBand />
      <Services />
      <Showcase />
      <TypeStatement />
      <Process />
      <Cta />
    </>
  );
}
