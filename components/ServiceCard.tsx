"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StaggerItem, ImageRevealMask, motion } from "@/components/motion";

/**
 * ServiceCard — CV2 Oversized Number Minimal
 * Editorial fashion's canonical card. Big number, short name, hairline rule,
 * tight description. Image masks in on scroll; whole card lifts on hover.
 */
export type Service = {
  number: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  imageSlot: string;
};

export default function ServiceCard({
  service,
  imageSrc,
}: {
  service: Service;
  imageSrc: string;
}) {
  return (
    <StaggerItem>
      <Link
        href={`/services/${service.slug}`}
        className="group block hairline-t pt-8 lg:pt-12 transition-opacity hover:opacity-95"
      >
        <div className="flex items-start justify-between gap-6 mb-8">
          <span className="font-display text-4xl md:text-5xl text-fg/40 tabular-nums leading-none tracking-tighter">
            {service.number}
          </span>
          <motion.span
            className="text-fg/60 group-hover:text-fg transition-all duration-500"
            whileHover={{ x: 4, y: -4 }}
          >
            <ArrowUpRight size={22} strokeWidth={1.5} />
          </motion.span>
        </div>

        <h3 className="font-display text-2xl md:text-[28px] leading-tight tracking-tighter mb-3 transition-colors">
          {service.name}
        </h3>
        <p className="type-body-editorial text-fg/75 mb-6 max-w-md">
          {service.summary}
        </p>

        {imageSrc && (
          <ImageRevealMask
            src={imageSrc}
            alt={service.name}
            className="aspect-[4/3] w-full"
          />
        )}

        <p className="text-sm text-fg/65 mt-6 max-w-md leading-relaxed">
          {service.description}
        </p>
      </Link>
    </StaggerItem>
  );
}
