/**
 * Admin-only stack: provisions the credentials CI needs and pushes them to
 * the GitHub repository as Actions secrets and variables.
 *
 * Deploy it locally, once (and again to rotate the token), with the
 * high-privilege `admin` profile:
 *
 *   bun run deploy:github
 *   # = bun alchemy deploy --config stacks/github.ts --profile admin
 */
import * as Cloudflare from "@alchemy.run/cloudflare";
import * as GitHub from "@alchemy.run/github";
import * as Alchemy from "alchemy";
import * as Output from "alchemy/Output";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Redacted from "effect/Redacted";

const owner = "matheuspuel";
const repository = "portfolio";
const zoneName = "puel.dev";
const prodUrl = "https://matheus.puel.dev";

export default Alchemy.Stack(
  "portfolio-github",
  {
    providers: Layer.mergeAll(Cloudflare.providers(), GitHub.providers()),
    state: Cloudflare.state(),
  },
  Effect.gen(function* () {
    const { accountId } = yield* yield* Cloudflare.CloudflareEnvironment;

    // The zone already exists in the account; read it, never manage it.
    const zone = Cloudflare.Zone.Zone.lookup({ name: zoneName });

    // A narrowly scoped token for CI: deploy Workers + the state store on
    // the account, and attach the custom domain (plus the apex redirect) on
    // the puel.dev zone only.
    const ciToken = yield* Cloudflare.ApiToken.AccountApiToken("CIToken", {
      name: "portfolio-github-actions",
      accountId,
      policies: [
        {
          effect: "allow",
          permissionGroups: [
            "Workers Scripts Write",
            "Workers KV Storage Write",
            "Account Settings Write",
            "Secrets Store Write",
            "Workers Tail Read",
          ],
          resources: { [`com.cloudflare.api.account.${accountId}`]: "*" },
        },
        {
          effect: "allow",
          permissionGroups: [
            "Zone Read",
            "DNS Write",
            "Workers Routes Write",
            // puel.dev → matheus.puel.dev redirect rule (alchemy.run.ts).
            "Dynamic URL Redirects Write",
          ],
          resources: zone.zoneId.pipe(
            Output.map((zoneId) => ({
              [`com.cloudflare.api.account.zone.${zoneId}`]: "*",
            })),
          ),
        },
      ],
    });

    yield* GitHub.Secret("cf-api-token", {
      owner,
      repository,
      name: "CLOUDFLARE_API_TOKEN",
      value: ciToken.value,
    });

    yield* GitHub.Secret("cf-account-id", {
      owner,
      repository,
      name: "CLOUDFLARE_ACCOUNT_ID",
      value: Redacted.make(accountId),
    });

    yield* GitHub.Variable("prod-url", {
      owner,
      repository,
      name: "PROD_URL",
      value: prodUrl,
    });

    return { tokenId: ciToken.tokenId };
  }),
);
