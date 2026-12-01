/**
 * OpenNext Configuration for Cloudflare Workers Pages
 * -------------------------------------------------
 * - Compatible with Next.js 16.3.4
 * - Uses the securityHeaders() from next.config.ts
 * - Worker name "cult-mitrav2" matches wrangler.jsonc to avoid
 *   "WORKER_SELF_REFERENCE references Worker 'cult-mitra-v2' which was not found"
 */

module.exports = {
  // The name of your Workers project (must match wrangler.jsonc worker_name)
  projectName: "cult-mitrav2",

  // Output format: "standalone" works best with Next.js server components
  output: "standalone",

  // Enable Node.js compatibility flags for broader Next.js compatibility
  nodeCompatibility: true,

  // Configure rewrites/redirects if needed
  // rewrites: async () => [],

  // Configure headers (we'll use public/_headers instead for simplicity,
  // but this can override or add additional headers)
  // headers: async () => [],

  // Important: Do NOT set experimental_sVG here - let Next.js handle it
  // experimental: {
  //   htmlSw: false,
  // },
};