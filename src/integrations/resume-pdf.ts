import { createReadStream } from "node:fs";
import { stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import type { AstroIntegration } from "astro";
import { chromium } from "playwright";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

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
        // Serve dist/ over HTTP: Astro links assets as /_astro/..., which file:// can't resolve.
        const server = createServer(async (req, res) => {
          const path = normalize(decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname));
          let file = join(root, path);
          try {
            if ((await stat(file)).isDirectory()) file = join(file, "index.html");
            await stat(file);
          } catch {
            res.writeHead(404).end();
            return;
          }
          res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
          createReadStream(file).pipe(res);
        });
        await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
        const { port } = server.address() as AddressInfo;

        // RESUME_CHROMIUM_PATH: use an existing Chrome/Chromium instead of Playwright's download.
        const browser = await chromium.launch({ executablePath: process.env.RESUME_CHROMIUM_PATH || undefined });
        try {
          const tab = await browser.newPage();
          await tab.goto(`http://127.0.0.1:${port}${page}`, { waitUntil: "networkidle" });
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
