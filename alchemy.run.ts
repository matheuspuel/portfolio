import * as Cloudflare from "@alchemy.run/cloudflare";
import * as GitHub from "@alchemy.run/github";
import * as Alchemy from "alchemy";
import * as Output from "alchemy/Output";
import { Stack } from "alchemy/Stack";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";

export const PROD_DOMAIN = "matheus.puel.dev";

/**
 * The portfolio site: a fully static Astro build served from Cloudflare
 * Worker static assets. Production is served on the custom domain;
 * every other stage (e.g. `pr-42`) gets its own `*.workers.dev` URL.
 */
export const Website = Cloudflare.Website.Astro(
  "Website",
  Effect.gen(function* () {
    const { stage } = yield* Stack;
    const isProd = stage === "prod";
    return {
      assets: { notFoundHandling: "404-page" as const },
      astro: {
        output: "static" as const,
        // Previews build with a non-production `site`, which makes the
        // layout emit `noindex` so preview URLs never get indexed.
        site: isProd ? `https://${PROD_DOMAIN}` : "https://preview.invalid",
      },
      ...(isProd ? { domain: PROD_DOMAIN } : {}),
    };
  }),
);

export default Alchemy.Stack(
  "portfolio",
  {
    providers: Layer.mergeAll(Cloudflare.providers(), GitHub.providers()),
    state: Cloudflare.state(),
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

Built from commit \`${github.sha.slice(0, 7)}\`.

---
_This comment updates automatically on every push and the preview is destroyed when the PR is closed._`,
      });
    }

    return { url: site.url };
  }),
);
