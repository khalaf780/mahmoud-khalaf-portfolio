import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const appCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "connect-src 'self' https://*.supabase.co",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'"
].join("; ");

const demoCsp = "frame-ancestors 'self'; base-uri 'self'; object-src 'none'";

const baseHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }
];

const isStaticExport = process.env.STATIC_EXPORT === "1";
const staticBasePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      basePath: staticBasePath,
      reactStrictMode: true,
      poweredByHeader: false,
      images: { unoptimized: true }
    }
  : {
      reactStrictMode: true,
      poweredByHeader: false,
      async rewrites() {
        return [
          { source: "/demos/:repo", destination: "/demos/:repo/index.html" },
          { source: "/demos/:repo/", destination: "/demos/:repo/index.html" }
        ];
      },
      async headers() {
        return [
          {
            source: "/((?!demos/).*)",
            headers: [...baseHeaders, { key: "Content-Security-Policy", value: appCsp }]
          },
          {
            source: "/demos/:path*",
            headers: [...baseHeaders, { key: "Content-Security-Policy", value: demoCsp }]
          },
          {
            source: "/api/:path*",
            headers: [{ key: "Cache-Control", value: "no-store, max-age=0" }]
          }
        ];
      }
    };

export default nextConfig;
