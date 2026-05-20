import type { Metadata } from "next";
import { FadeUp, TextReveal } from "@/components/motion";
import ContactForm from "@/components/ContactForm";
import { siteConfig } from "@/content/site-config";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Speak with the atelier",
  description:
    "MAISON LIVRE atelier — 12 rue de Sévigné, Marais, Paris. By appointment Tuesday through Friday, without appointment on Saturday. Press and atelier inquiries.",
  path: "/contact",
});

// CT3 — Type-Only No-Map
export default function ContactPage() {
  return (
    <>
      <section className="section-pad-lg bg-bg text-fg pt-40 pb-16">
        <div className="container-wide">
          <FadeUp>
            <p className="type-eyebrow text-fg/55 mb-10">Contact</p>
          </FadeUp>
          <TextReveal as="h1" className="font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.95] max-w-3xl">
            Speak with the atelier.
          </TextReveal>
          <FadeUp delay={0.3}>
            <p className="mt-10 type-body-editorial text-fg/70 max-w-xl">
              The studio replies within two working days. An appointment is not required for the Saturday hours, but is for the rest of the week.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="section-pad bg-cream text-fg hairline-t">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
            {/* Studio details */}
            <div className="md:col-span-5">
              <FadeUp>
                <p className="type-eyebrow text-fg/55 mb-6">The studio</p>
              </FadeUp>
              <FadeUp delay={0.1}>
                <address className="not-italic font-display text-xl md:text-2xl leading-snug tracking-tight mb-8">
                  {siteConfig.contact.address.split(",").map((line, i) => (
                    <span key={i} className="block">{line.trim()}</span>
                  ))}
                </address>
              </FadeUp>

              <FadeUp delay={0.2}>
                <div className="space-y-2 mb-12">
                  <p>
                    <a href={`mailto:${siteConfig.contact.email}`} className="font-mono text-sm border-b border-fg/30 hover:border-fg transition-colors">
                      {siteConfig.contact.email}
                    </a>
                  </p>
                  <p className="font-mono text-sm text-fg/70">{siteConfig.contact.phone}</p>
                </div>
              </FadeUp>

              <FadeUp delay={0.3}>
                <p className="type-eyebrow text-fg/55 mb-5">Hours</p>
                <ul className="space-y-3 hairline-t pt-5">
                  {siteConfig.contact.hours.map((h) => (
                    <li key={h.day} className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 text-sm">
                      <span className="font-display tracking-tight">{h.day}</span>
                      <span className="font-mono text-xs text-fg/65">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </FadeUp>
            </div>

            {/* Form */}
            <div className="md:col-span-7 md:pl-8">
              <FadeUp delay={0.1}>
                <p className="type-eyebrow text-fg/55 mb-6">Write to the atelier</p>
              </FadeUp>
              <FadeUp delay={0.2}>
                <ContactForm />
              </FadeUp>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
