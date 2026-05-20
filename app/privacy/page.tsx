import type { Metadata } from "next";
import { FadeUp } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Privacy",
  description: `Privacy policy for ${siteConfig.brand.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="section-pad-lg bg-bg text-fg pt-40">
      <div className="container-narrow">
        <FadeUp>
          <p className="type-eyebrow text-fg/55 mb-8">Legal</p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="font-display text-5xl md:text-6xl tracking-tighter leading-[0.95] mb-12">
            Privacy.
          </h1>
        </FadeUp>
        <FadeUp delay={0.2}>
          <div className="prose prose-lg max-w-none text-fg/80 space-y-6">
            <p>
              MAISON LIVRE collects contact information only from those who write to the atelier. We use it to reply to your inquiry and, if you have asked, to add your name to the seasonal lookbook list.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">What we keep</h2>
            <p>
              Name and email address, the message you sent, and the date you sent it. Nothing else is collected without your consent.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">What we do not do</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>We do not sell or share contact information with third parties.</li>
              <li>We do not run advertising trackers or third-party analytics on this site.</li>
              <li>We do not retain payment information; transactions are handled directly between the atelier and the buyer at the time of fitting.</li>
            </ul>
            <h2 className="font-display text-2xl mt-12 mb-4">Cookies</h2>
            <p>
              The site uses only essential session cookies for navigation. No marketing or tracking cookies are set.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">Your right to be forgotten</h2>
            <p>
              Write to <a href={`mailto:${siteConfig.contact.email}`} className="border-b border-fg/40">{siteConfig.contact.email}</a> and your record will be removed within seven working days.
            </p>
            <p className="text-sm text-fg/55 pt-8 hairline-t mt-12">
              Last updated: May 2026. MAISON LIVRE — 12 rue de Sévigné, 75004 Paris, France.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
