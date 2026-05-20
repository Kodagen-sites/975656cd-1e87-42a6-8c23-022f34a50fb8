import { siteConfig } from "@/content/site-config";
import ServiceCard from "@/components/ServiceCard";
import { FadeUp, StaggerChildren } from "@/components/motion";
import { img } from "@/lib/manifest";

export default function Services() {
  return (
    <section className="section-pad-lg bg-bg text-fg">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16 md:mb-24 items-end">
          <div className="md:col-span-7">
            <FadeUp>
              <p className="type-eyebrow text-fg/60 mb-6">The catalogue</p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[0.95]">
                A small line, <em className="italic text-fg/60 font-light">considered</em>.
              </h2>
            </FadeUp>
          </div>
          <div className="md:col-span-5 md:pl-16">
            <FadeUp delay={0.2}>
              <p className="type-body-editorial text-fg/75 leading-relaxed">
                Four practices, kept deliberately small. The line is what the studio can finish well in a year — sized 36 to 44, made twice.
              </p>
            </FadeUp>
          </div>
        </div>

        <StaggerChildren staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20 md:gap-y-28">
          {siteConfig.services.map((svc) => (
            <ServiceCard
              key={svc.slug}
              service={svc}
              imageSrc={img(svc.imageSlot)}
            />
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
