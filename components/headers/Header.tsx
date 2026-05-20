"use client";

import HeaderSplitEdges from "./HeaderSplitEdges";

export const HEADER_VARIANTS = {
  "split-edges": HeaderSplitEdges,
} as const;

export type HeaderVariantId = keyof typeof HEADER_VARIANTS;

export default function Header() {
  return <HeaderSplitEdges />;
}
