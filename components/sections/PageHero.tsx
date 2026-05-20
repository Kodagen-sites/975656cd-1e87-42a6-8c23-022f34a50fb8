import { FadeUp, TextReveal } from "@/components/motion";

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  image?: string;
};

export default function PageHero({ eyebrow, title, intro, image }: Props) {
  return (
    <section className="relative w-full min-h-[68vh] flex items-end overflow-hidden bg-ink text-cream">
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/80" />
      <div className="film-grain opacity-30" />

      <div className="relative container-wide pb-20 lg:pb-28 pt-40">
        {eyebrow && (
          <FadeUp>
            <p className="type-eyebrow text-cream/70 mb-6">{eyebrow}</p>
          </FadeUp>
        )}
        <TextReveal as="h1" className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] max-w-4xl">
          {title}
        </TextReveal>
        {intro && (
          <FadeUp delay={0.3}>
            <p className="mt-8 max-w-xl type-body-editorial text-cream/85">{intro}</p>
          </FadeUp>
        )}
      </div>
    </section>
  );
}
