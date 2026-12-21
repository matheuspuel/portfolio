import { rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { chromium } from "playwright";
import { ogRenders } from "../data/og";
import { serveDir } from "./serve-dir";

/**
 * After `astro build`, screenshots the source pages of the share images (src/pages/og/) in square
 * windows: the homepage card to /og.png and each project's logo to /og/<slug>.png. Then deletes
 * the source pages so only the PNGs ship. Fails the build if an image cannot be produced.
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
          const tab = await browser.newPage();
          for (const { source, output, size } of ogRenders) {
            await tab.setViewportSize({ width: size, height: size });
            await tab.goto(`${server.origin}${source}`, { waitUntil: "networkidle" });
            await tab.evaluate(() => document.fonts.ready);
            await tab.screenshot({ path: join(root, output), type: "png" });
            await rm(join(root, source), { recursive: true });
          }
          logger.info(`wrote ${ogRenders.length} Open Graph images`);
        } finally {
          await browser.close();
          server.close();
        }
      },
    },
  };
}
