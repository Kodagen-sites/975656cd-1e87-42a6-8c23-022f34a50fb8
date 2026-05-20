import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import { siteConfig } from "@/content/site-config";
import { FadeUp, MagneticButton } from "@/components/motion";
import { img } from "@/lib/manifest";
import { buildMeta } from "@/lib/seo";

export function generateStaticParams() {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const svc = siteConfig.services.find((s) => s.slug === slug);
  if (!svc) return buildMeta({ title: "Not found", noindex: true });
  return buildMeta({
    title: svc.name,
    description: svc.description,
    path: `/services/${svc.slug}`,
  });
}

export default async function ServiceDetailPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const svc = siteConfig.services.find((s) => s.slug === slug);
  if (!svc) notFound();

  const others = siteConfig.services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={`Service · ${svc.number}`}
        title={svc.name}
        intro={svc.summary}
        image={img(svc.imageSlot)}
      />

      <section className="section-pad-lg bg-bg text-fg">
        <div className="container-narrow">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <FadeUp className="md:col-span-4">
              <p className="type-eyebrow text-fg/55 mb-3">On the practice</p>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-fg/40">
                {svc.number} — {svc.name}
              </p>
            </FadeUp>
            <FadeUp delay={0.15} className="md:col-span-8">
              <p className="font-display text-2xl md:text-3xl leading-snug tracking-tight text-fg/90 mb-8">
                {svc.summary}
              </p>
              <p className="text-base text-fg/75 leading-relaxed max-w-prose">
                {svc.description}
              </p>
              <div className="mt-10">
                <MagneticButton href="/contact">Enquire about {svc.name.toLowerCase()}</MagneticButton>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      <section className="section-pad bg-cream text-fg hairline-t">
        <div className="container-wide">
          <FadeUp>
            <p className="type-eyebrow text-fg/55 mb-10">Also from the catalogue</p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {others.map((o) => (
              <FadeUp key={o.slug} delay={0.08}>
                <a href={`/services/${o.slug}`} className="block group hairline-t pt-8 hover:opacity-90">
                  <span className="font-display text-3xl text-fg/40 tabular-nums">{o.number}</span>
                  <h4 className="font-display text-xl md:text-2xl mt-3 mb-2 tracking-tight">{o.name}</h4>
                  <p className="text-sm text-fg/65 max-w-xs">{o.summary}</p>
                </a>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
