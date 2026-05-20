import manifest from "@/content/asset-manifest.json";

type AssetManifest = {
  images: Record<string, string>;
  videos: Record<string, string>;
  frames: Record<string, string[]>;
};

const m = manifest as AssetManifest;

export function img(slot: string, fallback?: string): string {
  return m.images[slot] ?? fallback ?? "";
}

export function video(slot: string, fallback?: string): string {
  return m.videos[slot] ?? fallback ?? "";
}
