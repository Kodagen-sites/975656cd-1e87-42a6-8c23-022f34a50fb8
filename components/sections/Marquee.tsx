import { Marquee } from "@/components/motion";

const phrases = [
  "Cut from a single length",
  "Sized 36 — 44",
  "Six fittings per piece",
  "Marais · Paris",
  "Made twice a year",
  "The archive · Indexed since 2017",
];

export default function MarqueeBand() {
  return (
    <section className="bg-ink text-cream py-6 hairline-light-t border-t border-cream/15">
      <Marquee speed={45}>
        {phrases.map((p, i) => (
          <span key={i} className="font-display text-2xl md:text-3xl tracking-tight flex items-center gap-16">
            {p}
            <span className="text-cream/30 text-base">◆</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
