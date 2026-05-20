import { FadeUp } from "@/components/motion";
import { siteConfig } from "@/content/site-config";

export default function ValueProp() {
  const { eyebrow, body } = siteConfig.valueProp;
  return (
    <section className="section-pad-lg bg-cream text-fg">
      <div className="container-narrow">
        <FadeUp>
          <p className="type-eyebrow text-fg/60 mb-10">{eyebrow}</p>
        </FadeUp>
        <div className="space-y-7">
          {body.map((p, i) => (
            <FadeUp key={i} delay={i * 0.12}>
              <p className="font-display text-2xl md:text-3xl lg:text-[34px] leading-[1.4] tracking-tight text-fg">
                {p}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
