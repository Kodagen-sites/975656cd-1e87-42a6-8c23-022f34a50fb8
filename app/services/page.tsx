import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import { siteConfig } from "@/content/site-config";
import { FadeUp, StaggerChildren } from "@/components/motion";
import ServiceCard from "@/components/ServiceCard";
import Cta from "@/components/sections/Cta";
import { img } from "@/lib/manifest";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Services",
  description:
    "Ready-to-wear, atelier commissions, archive translations, and private studio appointments at the MAISON LIVRE atelier in Paris.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Four practices, kept small."
        intro="The line is what the studio can finish well in a year. Ready-to-wear, commissions, archive translations, and private appointments."
        image={img("section-cta")}
      />
      <section className="section-pad-lg bg-bg text-fg">
        <div className="container-wide">
          <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20 md:gap-y-28">
            {siteConfig.services.map((svc) => (
              <ServiceCard key={svc.slug} service={svc} imageSrc={img(svc.imageSlot)} />
            ))}
          </StaggerChildren>
        </div>
      </section>
      <Cta />
    </>
  );
}
