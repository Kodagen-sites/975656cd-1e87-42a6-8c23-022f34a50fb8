import { siteConfig } from "@/content/site-config";
import { FadeUp, ImageRevealMask, Parallax } from "@/components/motion";
import { img } from "@/lib/manifest";

/**
 * Showcase — T5 image mosaic reveal.
 * 3-tile editorial mosaic of in-studio photography, with parallax depth.
 */
export default function Showcase() {
  const tiles = [
    { slot: "section-mockup", caption: "Atelier study — winter swatches", aspect: "aspect-[4/5]" },
    { slot: "service-archive-translation", caption: "Archive piece, S/S 2026 translation", aspect: "aspect-[5/6]" },
    { slot: "service-atelier-commissions", caption: "Commission notes, March", aspect: "aspect-[3/4]" },
  ];
  return (
    <section className="section-pad-lg bg-bg text-fg">
      <div className="container-wide">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <FadeUp>
              <p className="type-eyebrow text-fg/60 mb-5">From the studio</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.95] max-w-xl">
                Notes from the season in <em className="italic text-fg/55 font-light">measured</em> motion.
              </h2>
            </FadeUp>
          </div>
          <FadeUp delay={0.2}>
            <a
              href="/lookbook"
              className="font-mono text-[11px] uppercase tracking-[0.28em] text-fg/70 hover:text-fg pb-1 border-b border-fg/30 hover:border-fg transition-colors"
            >
              View the lookbook →
            </a>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10">
          {tiles.map((t, i) => (
            <FadeUp key={t.slot + i} delay={i * 0.12} className={i === 1 ? "md:translate-y-12" : i === 2 ? "md:-translate-y-6" : ""}>
              <figure className="card-hover">
                <Parallax strength={28} className={`${t.aspect} bg-ink/10`}>
                  <ImageRevealMask
                    src={img(t.slot)}
                    alt={t.caption}
                    className="w-full h-full scale-110"
                  />
                </Parallax>
                <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-fg/55">
                  {String(i + 1).padStart(2, "0")} — {t.caption}
                </figcaption>
              </figure>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
