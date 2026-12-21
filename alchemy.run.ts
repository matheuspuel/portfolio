import * as Cloudflare from "@alchemy.run/cloudflare";
import * as GitHub from "@alchemy.run/github";
import * as Alchemy from "alchemy";
import { localState } from "alchemy";
import * as Output from "alchemy/Output";
import { Stack } from "alchemy/Stack";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

export const PROD_DOMAIN = "matheus.puel.dev";
/** Hostnames that 301 (path and query preserved) to {@link PROD_DOMAIN}. */
export const REDIRECT_DOMAINS = ["puel.dev"];
/** The Cloudflare account's `workers.dev` subdomain, where non-production stages are served. */
export const WORKERS_SUBDOMAIN = "matheuspuel";

/**
 * `ALCHEMY_LOCAL_STATE=1` keeps stack state on disk in `.alchemy/` instead
 * of the shared Cloudflare state store, so `alchemy dev` runs with no
 * Cloudflare account at all (see `bun run dev:local`).
 */
const useLocalState = ["1", "true"].includes(
  (process.env.ALCHEMY_LOCAL_STATE ?? "").toLowerCase(),
);
if (useLocalState && process.env.CI) {
  throw new Error(
    "ALCHEMY_LOCAL_STATE is for local development only; CI must use the shared Cloudflare state store.",
  );
}

/**
 * The portfolio site: a fully static Astro build served from Cloudflare
 * Worker static assets. Production is served on the custom domain;
 * every other stage (e.g. `pr-42`) gets its own `*.workers.dev` URL.
 */
/** `portfolio` on prod, `portfolio-<stage>` elsewhere, as a valid DNS label. */
const workerName = (stage: string) =>
  stage === "prod"
    ? "portfolio"
    : `portfolio-${stage.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "")}`.slice(0, 63);

export const Website = Cloudflare.Website.Astro(
  "Website",
  Effect.gen(function* () {
    const { stage } = yield* Stack;
    const isProd = stage === "prod";
    return {
      // Fixed Worker name, so preview URLs are predictable:
      // https://portfolio-pr-42.<account-subdomain>.workers.dev
      name: workerName(stage),
      assets: { notFoundHandling: "404-page" as const },
      astro: {
        output: "static" as const,
        // Previews build with their own workers.dev URL as `site`: the layout
        // then emits `noindex`, so preview URLs never get indexed, and points
        // Open Graph images at the preview, where new images already exist.
        site: isProd
          ? `https://${PROD_DOMAIN}`
          : `https://${workerName(stage)}.${WORKERS_SUBDOMAIN}.workers.dev`,
      },
      ...(isProd
        ? { domain: { name: PROD_DOMAIN, redirects: REDIRECT_DOMAINS } }
        : {}),
    };
  }),
);

export default Alchemy.Stack(
  "portfolio",
  {
    providers: Layer.mergeAll(Cloudflare.providers(), GitHub.providers()),
    state: useLocalState ? localState() : Cloudflare.state(),
  },
  Effect.gen(function* () {
    const site = yield* Website;
    const github = yield* GitHub.GitHubEnv;

    // On pull requests, post (and keep updating) a comment with the preview URL.
    if (github?.pr) {
      yield* GitHub.Comment("preview-comment", {
        owner: github.owner,
        repository: github.repository,
        issueNumber: github.pr,
        body: Output.interpolate`## 🚀 Preview deployed

**URL:** ${site.url}

Built from commit \`${(process.env.PR_HEAD_SHA || github.sha).slice(0, 7)}\`.

---
_This comment updates automatically on every push and the preview is destroyed when the PR is closed._`,
      });
    }

    return { url: site.url };
  }),
);
