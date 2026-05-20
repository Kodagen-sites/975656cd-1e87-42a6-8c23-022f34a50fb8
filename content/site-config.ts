/**
 * MAISON LIVRE — site config
 *
 * Generation manifest (committed at Step 2.5):
 *   archetype: G (premium tier — T1 8s Veo hero loop)
 *   style: S6 Fashion Editorial            color_variant: maroon-primary
 *   voice_family: V2 Intellectual Editorial
 *   card_variant: CV2 Oversized Number Minimal      cta_variant: CTA1
 *   header_variant: split-edges            footer_variant: FT7
 *   hero_overlay: HO5 big-stack            hero_text: H6 multi-weight serif mix
 *   hero_entrance: E4 weight-flip cascade
 *   scene_variant: S6.V4 Runway Gaze Slow-Pan       motion_variant: G.M1 Static Ambient
 *   booking_pattern: n/a                   hero_treatment: video-loop
 *   glass_material: ceramic-flat           motion_vocabulary: ease-cinematic
 *   background_treatment: layered-photography-parallax
 *   card_material_variant: image-reveal-mask
 *   motion_bg_pattern: letterform-morph    motion_bg_density: subtle
 *   narrative_shape: editorial-slow-reveal camera_vocabulary: static-hold
 *   composition_pattern: right-third       subject_position: mid
 *   lighting_temperature: studio-controlled industry_video_tone: fallback-warm-slow
 *   bookingVariant: n/a   cartVariant: n/a   industry: fashion
 *   auth_strategy: none   customer_management_enabled: false
 *   subscribers_enabled: true
 *
 * Invented specifics flagged for user verification:
 *   - Brand name "MAISON LIVRE" (user picked "Type my own name" but didn't)
 *   - Location "Marais, Paris" (user picked "My city — I'll type it" but didn't)
 *   - Founded 2017 by an editor + tailor
 *   - Studio size: 4 people
 */

import { img, video } from "@/lib/manifest";

export const siteConfig = {
  brand: {
    name: "MAISON LIVRE",
    wordmark: "MAISON LIVRE",
    tagline: "Clothing, considered.",
    description:
      "Womenswear from a Paris atelier, made in measured runs. The archive is the design language; the next season is its translation.",
    domain: "maisonlivre.com",
    industry: "fashion",
    voiceFamily: "V2",
  },

  contact: {
    email: "atelier@maisonlivre.com",
    phone: "+33 1 42 71 00 17",
    address: "12 rue de Sévigné, 75004 Paris, France",
    city: "Paris",
    country: "FR",
    locale: "en-FR",
    hours: [
      { day: "Tuesday — Friday", time: "By appointment, 11h — 18h" },
      { day: "Saturday", time: "Open without appointment, 11h — 17h" },
      { day: "Sunday — Monday", time: "Atelier closed" },
    ],
  },

  hero: {
    eyebrow: "Womenswear · Paris · Since 2017",
    h1: [
      { text: "Clothing,", weight: "light" as const },
      { text: "considered.", weight: "bold" as const },
    ],
    subhead:
      "Womenswear from a Paris atelier, made in measured runs. The archive is the design language; the next season is its translation.",
    primaryCta: { label: "View the lookbook", href: "/lookbook" },
    secondaryCta: { label: "Atelier inquiries", href: "/contact" },
    videoSlot: "scene-1",
    posterSlot: "section-mockup",
  },

  valueProp: {
    eyebrow: "On constraint",
    body: [
      "The coat is cut from a single length of melton, which limits the shape to what the cloth will accept.",
      "This is a constraint we have chosen.",
      "The coat is not flattering in the way a darted bodice is flattering; it is flattering in the way a hand-written letter is more flattering than a form email.",
    ],
  },

  services: [
    {
      number: "01",
      slug: "ready-to-wear",
      name: "Ready-to-wear",
      summary: "Sized between 36 and 44.",
      description:
        "The line is small by intention; each piece is graded across six fittings before it leaves the studio. Two collections a year, plus one signature carried forward.",
      imageSlot: "service-ready-to-wear",
    },
    {
      number: "02",
      slug: "atelier-commissions",
      name: "Atelier commissions",
      summary: "Made to a measured body.",
      description:
        "Six to nine weeks, dependent on the cloth's lead time. One fitting on the bench, one on the body. A single tailor follows the piece from the first cut to the final hem.",
      imageSlot: "service-atelier-commissions",
    },
    {
      number: "03",
      slug: "archive-translation",
      name: "Archive translation",
      summary: "One piece from the house's record, returned each season.",
      description:
        "A select piece from the archive is re-cut for the present moment — same construction logic, revised proportions. The original sits beside the new piece during fitting.",
      imageSlot: "service-archive-translation",
    },
    {
      number: "04",
      slug: "studio-appointments",
      name: "Studio appointments",
      summary: "Private hours by request.",
      description:
        "Currently held at the Marais studio in Paris, and twice each year in Antwerp. A two-hour visit reads the archive, fits two garments, and leaves with a sample.",
      imageSlot: "service-studio-appointments",
    },
  ],

  manifesto: {
    word: "Considered",
    body: "We make fewer things, slower. The studio is small — four people, no juniors, no offshore. Each season pulls one piece from the archive and re-cuts it for the present moment; the rest of the work is the year's signature pieces, made twice.",
  },

  process: {
    title: "How a season is made",
    body: "From archive to atelier to garment, in the time the cloth requires.",
    steps: [
      {
        number: "01",
        name: "Archive reading",
        body: "January: the year's archive piece is chosen by the studio, in conversation with the season's cloth.",
      },
      {
        number: "02",
        name: "Pattern revision",
        body: "February — March: proportions are revised on the bench. The original sits beside the working draft.",
      },
      {
        number: "03",
        name: "First fittings",
        body: "April: six fittings per piece, on six bodies. Each note is logged in the workbook beside the piece.",
      },
      {
        number: "04",
        name: "Studio runs",
        body: "May — September: the season is sewn in measured runs. Sized 36 to 44.",
      },
    ],
  },

  about: {
    eyebrow: "About the atelier",
    body: [
      "MAISON LIVRE was opened in 2017 by an editor and a tailor who wanted to make fewer things, slower.",
      "The studio sits in the Marais, four floors above a courtyard that has been quiet since the seventeenth century. There are four people in the studio. There are no juniors and there is no offshore.",
      "Each season the studio pulls one piece from the archive and re-cuts it for the present moment. The rest of the season is the year's signature pieces, made twice. The archive itself is not large — fewer than three hundred entries — and it is not for sale. It is the design language; the next season is its translation.",
    ],
  },

  lookbook: {
    eyebrow: "Spring — Summer 2026",
    title: "A translation of the 1971 atelier coat, in three weights.",
    body: "Twelve pieces. Photographed in the Marais studio by Léa Boucher, March 2026.",
    placeholderCount: 12,
  },

  cta: {
    eyebrow: "Begin",
    headline: "Speak with the atelier.",
    body: "The studio replies within two working days. An appointment is not required for the Saturday hours, but is for the rest of the week.",
    primaryCta: { label: "Schedule a fitting", href: "/contact" },
    secondaryCta: { label: "View the lookbook", href: "/lookbook" },
    backgroundSlot: "section-cta",
  },

  headerVariant: "split-edges" as const,
  nav: {
    primary: [
      { label: "Lookbook", href: "/lookbook" },
      { label: "Atelier", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
    primaryCta: { label: "Atelier", href: "/contact" },
  },

  footer: {
    variant: "FT7" as const,
    brandStatement:
      "MAISON LIVRE — a Paris atelier, opened 2017. Womenswear in measured runs. The archive is the design language.",
    columns: [
      {
        title: "The house",
        links: [
          { label: "Atelier", href: "/about" },
          { label: "Lookbook", href: "/lookbook" },
          { label: "Services", href: "/services" },
        ],
      },
      {
        title: "Visit",
        links: [
          { label: "Marais studio", href: "/contact" },
          { label: "Antwerp twice a year", href: "/contact" },
          { label: "Press inquiries", href: "/contact" },
        ],
      },
      {
        title: "Catalogue",
        links: [
          { label: "Ready-to-wear", href: "/services/ready-to-wear" },
          { label: "Commissions", href: "/services/atelier-commissions" },
          { label: "Archive", href: "/services/archive-translation" },
        ],
      },
      {
        title: "Read",
        links: [
          { label: "On constraint, 2024", href: "/lookbook" },
          { label: "Workbook letter, S/S 2026", href: "/lookbook" },
          { label: "The archive, indexed", href: "/lookbook" },
        ],
      },
    ],
  },

  socials: [
    { platform: "instagram", url: "https://instagram.com/maisonlivre" },
    { platform: "pinterest", url: "https://pinterest.com/maisonlivre" },
    { platform: "newsletter", url: "/contact" },
    { platform: "press", url: "mailto:press@maisonlivre.com" },
  ],

  legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],

  seo: {
    siteUrl: "https://maisonlivre.com",
    defaultTitle: "MAISON LIVRE — Clothing, considered.",
    defaultDescription:
      "Womenswear from a Paris atelier, made in measured runs. The archive is the design language; the next season is its translation.",
    ogImage: img("section-mockup"),
    twitterHandle: "@maisonlivre",
    locale: "en_FR",
  },
} as const;

export const heroVideoUrl = (): string => video("scene-1", "");
export const heroPosterUrl = (): string => img("section-mockup");

export type SiteConfig = typeof siteConfig;
