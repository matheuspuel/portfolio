import { rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { chromium } from "playwright";
import { OG_PROJECT_SIZE, ogImagePath, ogProjects, ogSourcePath, projectSlug } from "../data/og";
import { serveDir } from "./serve-dir";

/**
 * After `astro build`, screenshots each project's logo at /og/<slug>/ (src/pages/og/[slug].astro)
 * into /og/<slug>.png, the square Open Graph image of its case study, then deletes the source page
 * so only the PNG ships. Fails the build if an image cannot be produced.
 */
export default function ogImages(): AstroIntegration {
  return {
    name: "og-images",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const server = await serveDir(root);
        // Same override as the résumé: an existing Chrome/Chromium instead of Playwright's download.
        const browser = await chromium.launch({ executablePath: process.env.RESUME_CHROMIUM_PATH || undefined });
        try {
          const tab = await browser.newPage({ viewport: { width: OG_PROJECT_SIZE, height: OG_PROJECT_SIZE } });
          for (const project of ogProjects) {
            const slug = projectSlug(project);
            await tab.goto(`${server.origin}${ogSourcePath(slug)}`, { waitUntil: "networkidle" });
            await tab.evaluate(() => document.fonts.ready);
            await tab.screenshot({ path: join(root, ogImagePath(slug)), type: "png" });
            await rm(join(root, ogSourcePath(slug)), { recursive: true });
          }
          logger.info(`wrote ${ogProjects.length} Open Graph images to /og/`);
        } finally {
          await browser.close();
          server.close();
        }
      },
    },
  };
}
