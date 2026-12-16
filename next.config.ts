import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {};

export default async function config(phase: string): Promise<NextConfig> {
  // Gives `next dev` access to Cloudflare bindings. Only runs in dev, so the
  // Vercel build and the OpenNext (Cloudflare) build never start Wrangler.
  if (phase === PHASE_DEVELOPMENT_SERVER) {
    const { initOpenNextCloudflareForDev } = await import("@opennextjs/cloudflare");
    void initOpenNextCloudflareForDev();
  }
  return nextConfig;
}
