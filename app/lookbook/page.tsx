import type { Metadata } from "next";
import { FadeUp, StaggerChildren, StaggerItem, ImageRevealMask } from "@/components/motion";
import PageHero from "@/components/sections/PageHero";
import Cta from "@/components/sections/Cta";
import { siteConfig } from "@/content/site-config";
import { img } from "@/lib/manifest";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Lookbook — S/S 2026",
  description:
    "Spring — Summer 2026 lookbook from MAISON LIVRE: a translation of the 1971 atelier coat, in three weights. Twelve pieces, photographed in the Marais.",
  path: "/lookbook",
});

// WK1 — Masonry Grid Editorial. Twelve tiles in three columns with varied aspects.
const TILES = [
  { slot: "service-ready-to-wear", aspect: "aspect-[4/5]", caption: "01 — The Atelier Coat, Charcoal Melton" },
  { slot: "service-archive-translation", aspect: "aspect-[3/4]", caption: "02 — Archive Translation, Dusty Rose Wool" },
  { slot: "section-mockup", aspect: "aspect-[1/1]", caption: "03 — Blazer in Bound Buttonhole" },
  { slot: "service-atelier-commissions", aspect: "aspect-[3/4]", caption: "04 — Notebook, Bench Day Two" },
  { slot: "service-studio-appointments", aspect: "aspect-[4/5]", caption: "05 — Fitting Corner, Late Light" },
  { slot: "section-cta", aspect: "aspect-[3/2]", caption: "06 — Brass, Bone, Cream — Still Life" },
  { slot: "service-ready-to-wear", aspect: "aspect-[1/1]", caption: "07 — Silk Blouse, Mother-of-Pearl" },
  { slot: "service-archive-translation", aspect: "aspect-[4/5]", caption: "08 — Side-by-Side: 1971 / 2026" },
  { slot: "section-mockup", aspect: "aspect-[3/4]", caption: "09 — Top-Down Catalogue Page" },
  { slot: "service-atelier-commissions", aspect: "aspect-[1/1]", caption: "10 — Tools, Cream Paper" },
  { slot: "service-studio-appointments", aspect: "aspect-[3/2]", caption: "11 — The Bentwood Chair" },
  { slot: "section-cta", aspect: "aspect-[4/5]", caption: "12 — Workbench, Maroon Wall, Tungsten" },
];

export default function LookbookPage() {
  return (
    <>
      <PageHero
        eyebrow={siteConfig.lookbook.eyebrow}
        title={siteConfig.lookbook.title}
        intro={siteConfig.lookbook.body}
        image={img("service-archive-translation")}
      />

      <section className="section-pad-lg bg-bg text-fg">
        <div className="container-wide">
          <StaggerChildren staggerDelay={0.06} className="columns-1 md:columns-2 lg:columns-3 gap-6 lg:gap-10 [column-fill:_balance]">
            {TILES.map((t, i) => (
              <StaggerItem key={i} className="mb-6 lg:mb-10 break-inside-avoid">
                <figure>
                  <div className={`${t.aspect} w-full bg-ink/10 overflow-hidden`}>
                    <ImageRevealMask src={img(t.slot)} alt={t.caption} className="w-full h-full" />
                  </div>
                  <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.28em] text-fg/55">
                    {t.caption}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* Colophon */}
      <section className="section-pad bg-cream text-fg hairline-t">
        <div className="container-narrow">
          <FadeUp>
            <p className="type-eyebrow text-fg/55 mb-8">Colophon</p>
            <p className="font-display text-xl md:text-2xl leading-snug tracking-tight max-w-2xl">
              Photographed by Léa Boucher, Paris — March 2026. Set in the Marais atelier on cream cyclorama. Twelve pieces, all from the season's runs, sized 36 to 44. Printed by Imprimerie Chirat, Lyon, on Munken Pure Rough 130gsm. A single bound copy is available on request.
            </p>
          </FadeUp>
        </div>
      </section>

      <Cta />
    </>
  );
}
