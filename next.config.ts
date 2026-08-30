import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // Dev only — lets phones/other devices on the LAN load `next dev`'s JS chunks.
  // Without this, Next 16 blocks its dev assets from non-localhost origins, so a
  // phone hitting http://<lan-ip>:3000 gets the SSR shell with no interactivity.
  allowedDevOrigins: ["192.168.1.*", "192.168.0.*", "10.0.0.*", "*.local"],
  images: {
    // Serve modern formats; add remote hosts here if we later pull images from a CMS.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Legacy URL redirects go here once the old site's routes are captured.
    return [];
  },
};

export default withNextIntl(nextConfig);
