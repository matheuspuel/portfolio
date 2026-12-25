# matheus.puel.dev

Personal portfolio (and soon, blog) of Matheus Puel — live at **https://matheus.puel.dev**.

- **Site:** [Astro](https://astro.build), fully static, zero client JS.
- **Hosting:** Cloudflare Workers static assets.
- **Infrastructure as code:** [Alchemy v2](https://alchemy.run) (`alchemy.run.ts`).
- **CI/CD:** GitHub Actions — production on push to `main`, an isolated preview per pull request (URL posted as a PR comment), preview destroyed when the PR closes.
- **CI credentials as code:** `stacks/github.ts` mints a scoped Cloudflare API token and writes it to the repo's Actions secrets.

## Structure

```
alchemy.run.ts          App stack: Astro website, prod custom domain + puel.dev redirect, PR preview comment
stacks/github.ts        Admin stack: CI token + GitHub Actions secrets/variables
src/data/profile.ts     All homepage and résumé content (edit this to update the site and the PDF)
src/pages/resume.astro  Print layout of the résumé, printed to /matheus-puel-resume.pdf on every build
src/integrations/       Build hooks that, with headless Chromium, print the résumé to PDF and render
                        the square share images: the homepage card (src/pages/og/site.astro → /og.png)
                        and each case study's logo (src/pages/og/[slug].astro → /og/<slug>.png)
public/_redirects       Short links, e.g. /effect-prs → my merged Effect pull requests on GitHub
src/components/         Homepage sections
src/layouts/Base.astro  SEO meta, Open Graph, JSON-LD
.github/workflows/      Deploy / preview / cleanup workflow
```

## Local development

```bash
bun install
bun run dev:local  # full stack in dev mode, no Cloudflare account needed → http://localhost:1337
bun run dev        # plain Astro dev server → http://localhost:4321
bun run build      # static build into dist/
bun run check      # astro check + tsc
```

## Résumé PDF

The résumé is not a file in the repo: `bun run build` (and so every deploy) renders `/resume` from
`src/data/profile.ts` and prints it to `dist/matheus-puel-resume.pdf`, linked from the hero and contact
buttons. To change it, edit `profile.ts` and preview live at http://localhost:4321/resume with `bun run dev`.
Resume-only tweaks go in `profile.resume` (summary, which projects), `resumeHighlights` on a job and
`resumeLine` on a project. Keep it to one page: the detail belongs in the site's case studies, which the
résumé links to.

Link preview images are rendered on each build too, all square because WhatsApp crops previews to a
square: the homepage's `/og.png` (1200×1200, from `src/pages/og/site.astro`, preview at
http://localhost:4321/og/site/) and each project page's logo as a 512×512 `/og/<slug>.png` (from
`src/pages/og/[slug].astro`, preview at http://localhost:4321/og/global-sim/).

The build needs Chromium once per machine: `bunx playwright install chromium`, or point
`RESUME_CHROMIUM_PATH` at an existing Chrome/Chromium binary.

`dev:local` sets `ALCHEMY_LOCAL_STATE=1`, which makes `alchemy.run.ts` keep its state on disk in
`.alchemy/` instead of the shared Cloudflare state store. Under `alchemy dev` the website runs Astro's
own dev server locally, so nothing touches Cloudflare. You can also put the variable in `.env`
(see `.env.example`). The stack refuses the variable when `CI` is set, so CI always uses the
shared state. `bun run dev:cloud` runs `alchemy dev` against the shared Cloudflare state.

## Stages

| Stage   | Trigger            | URL                                   |
| ------- | ------------------ | ------------------------------------- |
| `prod`  | push to `main`     | https://matheus.puel.dev (https://puel.dev 301s here) |
| `pr-N`  | pull request #N    | `*.workers.dev` (posted on the PR)    |

Non-production builds emit `<meta name="robots" content="noindex">`.

## One-time setup

### 1. Default profile (day-to-day deploys)

```bash
bun alchemy profile edit --add Cloudflare   # OAuth is fine here
```

### 2. `admin` profile (only for `stacks/github.ts`)

```bash
bun alchemy profile create admin
bun alchemy profile edit --profile admin --add Cloudflare
bun alchemy profile edit --profile admin --add GitHub
```

- **Cloudflare:** choose *API Token or API Key*, **not** OAuth (OAuth can't create API tokens). Use the Global API Key + email, or a token with `User → API Tokens → Write` **and** `Account → API Tokens → Write`.
- **GitHub:** `gh` CLI, or a PAT with `repo` + `workflow` scopes.

Treat the admin profile like root — use it only for the command below.

### 3. Push CI credentials to GitHub

```bash
bun run deploy:github
# = bun alchemy deploy --config stacks/github.ts --profile admin
```

This creates:

- Cloudflare account token `portfolio-github-actions` — Workers Scripts/KV write, Account Settings write, Secrets Store write (for the Alchemy state store), Workers Tail read; plus Zone read, DNS write, Workers Routes write and Dynamic URL Redirects write on `puel.dev` only.
- Actions secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`.
- Actions variable `PROD_URL`.

Re-run it to rotate the token or change its permissions.

### 4. Deploy

Merge to `main` → production deploys to https://matheus.puel.dev. Or deploy manually:

```bash
bun alchemy deploy --stage prod
```

State is stored remotely in your Cloudflare account (`Cloudflare.state()`), shared by local and CI runs.
