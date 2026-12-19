import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { RESUME_PATH } from "./src/data/profile";
import resumePdf from "./src/integrations/resume-pdf";

// No `adapter` here: Alchemy's Cloudflare.Website.Astro injects its own
// wrangler-free Cloudflare adapter at deploy time.
export default defineConfig({
  site: "https://matheus.puel.dev",
  output: "static",
  trailingSlash: "ignore",
  integrations: [
    // /resume is only the print source of the PDF; keep it out of the sitemap.
    sitemap({ filter: (page) => !new URL(page).pathname.startsWith("/resume") }),
    resumePdf({ page: "/resume/", output: RESUME_PATH }),
  ],
});
