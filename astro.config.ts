import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { RESUME_PATH } from "./src/data/profile";
import ogImages from "./src/integrations/og-images";
import resumePdf from "./src/integrations/resume-pdf";

// No `adapter` here: Alchemy's Cloudflare.Website.Astro injects its own
// wrangler-free Cloudflare adapter at deploy time.
export default defineConfig({
  site: "https://matheus.puel.dev",
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    // /resume and /og/* are only the sources of the PDF and the Open Graph images; keep them out of the sitemap.
    sitemap({ filter: (page) => !/^\/(resume|og)\//.test(new URL(page).pathname) }),
    resumePdf({ page: "/resume/", output: RESUME_PATH }),
    ogImages(),
  ],
});
