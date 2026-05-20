import type { Metadata } from "next";
import { FadeUp } from "@/components/motion";
import { siteConfig } from "@/content/site-config";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Terms",
  description: `Terms of use for ${siteConfig.brand.name}.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <section className="section-pad-lg bg-bg text-fg pt-40">
      <div className="container-narrow">
        <FadeUp>
          <p className="type-eyebrow text-fg/55 mb-8">Legal</p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h1 className="font-display text-5xl md:text-6xl tracking-tighter leading-[0.95] mb-12">
            Terms.
          </h1>
        </FadeUp>
        <FadeUp delay={0.2}>
          <div className="prose prose-lg max-w-none text-fg/80 space-y-6">
            <h2 className="font-display text-2xl mb-4">Use of the site</h2>
            <p>
              This site is published by MAISON LIVRE, a small atelier in Paris. The content — photography, copy, archive notes — is the work of the studio and is provided for visitors to read and view, not to reproduce.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">Lookbook and archive</h2>
            <p>
              Lookbook images and the archive index may be downloaded for private reference only. Press inquiries — including requests for high-resolution photography or rights to reprint — should be addressed to the studio in writing.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">Commissions and appointments</h2>
            <p>
              A commission is held by a fifty per cent deposit at first fitting; the balance is settled at delivery. An appointment cancelled with less than 48 hours' notice forfeits the booking fee. Bookings made for the same week are accepted at the studio's discretion.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">Returns</h2>
            <p>
              Ready-to-wear may be returned in original condition within fourteen days of receipt. Atelier commissions are made to a measured body and are not returnable; small alterations within six months of delivery are at no charge.
            </p>
            <h2 className="font-display text-2xl mt-12 mb-4">Jurisdiction</h2>
            <p>
              This site, and any commission undertaken via this site, is subject to the laws of the French Republic, with disputes heard in the Tribunal de Commerce de Paris.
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
