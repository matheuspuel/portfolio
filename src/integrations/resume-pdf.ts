import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { chromium } from "playwright";
import { serveDir } from "./serve-dir";

/**
 * After `astro build`, prints the built `page` to a PDF at `output` (both site paths)
 * with headless Chromium, so the résumé is regenerated from the site's data on every build.
 * Fails the build if the PDF cannot be produced, so a deploy never ships a stale one.
 */
export default function resumePdf({ page, output }: { page: string; output: string }): AstroIntegration {
  return {
    name: "resume-pdf",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const server = await serveDir(root);

        // RESUME_CHROMIUM_PATH: use an existing Chrome/Chromium instead of Playwright's download.
        const browser = await chromium.launch({ executablePath: process.env.RESUME_CHROMIUM_PATH || undefined });
        try {
          const tab = await browser.newPage();
          await tab.goto(`${server.origin}${page}`, { waitUntil: "networkidle" });
          await tab.evaluate(() => document.fonts.ready);
          const pdf = await tab.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
          await writeFile(join(root, output), pdf);
          logger.info(`wrote ${output} (${Math.round(pdf.length / 1024)} KB)`);
        } finally {
          await browser.close();
          server.close();
        }
      },
    },
  };
}
