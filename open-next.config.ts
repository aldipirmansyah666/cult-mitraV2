// OpenNext Configuration for Cloudflare Workers Pages
// -------------------------------------------------
// Dipergunakan sebagai referensi konfigurasi utama.
// Konfigurasi ini saling kompatibel dengan open-next.config.json.

// Menentukan konfigurasi Cloudflare default agar tidak "empty"
// Saat build/di-deploy tanpa --openNextConfigPath, config ini yang dibaca.
export default {
  projectName: "cult-mitrav2",
  output: "standalone",
  nodeCompatibility: true,
  default: {
    override: {
      wrapper: "cloudflare-node",
      converter: "edge",
      proxyExternalRequest: "fetch",
      incrementalCache: "dummy",
      tagCache: "dummy",
      queue: "direct",
    },
  },
  edgeExternals: ["node:crypto"],
  middleware: {
    external: true,
    override: {
      wrapper: "cloudflare-edge",
      converter: "edge",
      proxyExternalRequest: "fetch",
      incrementalCache: "dummy",
      tagCache: "dummy",
      queue: "direct",
    },
  },
};