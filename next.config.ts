import type { NextConfig } from "next";
import path from "node:path";

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline' https://payments.yoco.com https://js.yoco.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://payments.yoco.com https://js.yoco.com https://www.google-analytics.com; connect-src 'self' https://payments.yoco.com https://api.yoco.com https://www.google-analytics.com https://*.google-analytics.com https://region1.google-analytics.com; frame-src 'self' https://payments.yoco.com https://js.yoco.com https://drive.google.com; upgrade-insecure-requests;" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  images: {
    // next/image is not used anywhere in this app, and nothing here serves
    // remote images. The previous `hostname: '**'` (http AND https) let the
    // /_next/image optimizer fetch and process an image from ANY host on the
    // internet, which is the reachable half of the Next.js image-optimizer
    // SVG RCE (GHSA-2464-fhr4-w9xw). Keep this list empty so the optimizer
    // will not fetch remote URLs; add specific hostnames only if a remote
    // image is ever genuinely needed.
    remotePatterns: [],
    // Belt and braces: never let the optimizer rasterise SVG.
    dangerouslyAllowSVG: false,
  },
  outputFileTracingRoot: path.resolve(__dirname, '../../'),
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
