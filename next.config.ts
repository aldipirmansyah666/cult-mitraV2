import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

/** Headers keamanan dasar untuk Next.js 16 SSG */
function securityHeaders() {
  return [
    {
      source: "/(.*)",
      headers: [
        // Mencegah MIME-type sniffing di browser
        { key: "X-Content-Type-Options", value: "nosniff" },
        // Mencegah halaman embed di frame lain (clickjacking)
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        // KontrolReferrer info antar-origin
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
      ],
    },
  ];
}

export default nextConfig;
export { securityHeaders };
