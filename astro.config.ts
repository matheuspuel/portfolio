import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// No `adapter` here: Alchemy's Cloudflare.Website.Astro injects its own
// wrangler-free Cloudflare adapter at deploy time.
export default defineConfig({
  site: "https://matheus.puel.dev",
  output: "static",
  trailingSlash: "ignore",
  integrations: [sitemap()],
});
