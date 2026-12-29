# @tanstack/create

## 0.73.4

### Patch Changes

- Enforce `routerOnly` from `.cta.json` when adding add-ons with `addToApp` and `promptForAddOns` (`tanstack add`), rejecting Start-only add-ons and only offering Router-only compatible add-ons during interactive selection. ([#632](https://github.com/TanStack/cli/pull/632))

- Move the React Neon add-on client from `src/db.ts` to `src/lib/neon.ts` so combining the `neon` and `prisma` add-ons does not overwrite `src/db.ts` and break demo or Better Auth imports. ([#633](https://github.com/TanStack/cli/pull/633))

## 0.73.3

### Patch Changes

- Restore Apollo Client router initialization (`ApolloClient`, `routerWithApolloClient`, and `routerWithApolloClient.defaultContext`) in React Start's `src/router.tsx` template, compose it with `tanstack-query` context when both add-ons are enabled, and fix type-only and unused imports in `demo.apollo-client.tsx`. ([#629](https://github.com/TanStack/cli/pull/629))

- Remove the broken default `start` script from Solid Start apps built with Vite. Deployment add-ons can still supply a start command for their own output. ([#630](https://github.com/TanStack/cli/pull/630))

## 0.73.2

### Patch Changes

- Populate default add-on options when adding optionized add-ons to an existing app with `addToApp` (`tanstack add`), while preserving any existing `addOnOptions` in `.cta.json`. ([#626](https://github.com/TanStack/cli/pull/626))

- Wrap Solid Start routers with `QueryClientProvider` when the `tanstack-query` add-on is enabled, and remove the unused `provider` integration entry from the Solid `tanstack-query` add-on metadata. ([#627](https://github.com/TanStack/cli/pull/627))

## 0.73.1

### Patch Changes

- Keep the Ultracite Biome config pointing at a real Tailwind stylesheet when an add-on, rather than a starter, moves or removes `src/styles.css`, and when a starter ships its stylesheet as an encoded file. ([#624](https://github.com/TanStack/cli/pull/624))

- Fix lint errors in fresh React apps that use the Ultracite Biome preset. Biome now reads the starter's Tailwind theme, so it sorts classes such as `text-sea-ink` correctly. ([#618](https://github.com/TanStack/cli/pull/618))

  Custom starters that move or remove `src/styles.css` now get a Biome config that points at their Tailwind stylesheet, or no stylesheet entry when there isn't one.

## 0.73.0

### Minor Changes

- Generate React and Solid Cloudflare apps with Vite plugin v2 and `cloudflare.config.ts`. The generated deploy script uses `cf` to publish the Vite build. ([#620](https://github.com/TanStack/cli/pull/620))

## 0.72.5

### Patch Changes

- Fix TypeScript errors in generated Resume apps by letting the React chat hook infer its own options. ([#615](https://github.com/TanStack/cli/pull/615))

## 0.72.4

### Patch Changes

- Install and run the local Intent CLI for opted-in scaffolds, seed exact dependency permissions only for fresh projects, and preserve existing projects' Intent policies and dependency versions when adding add-ons. ([#513](https://github.com/TanStack/cli/pull/513))

## 0.72.3

### Patch Changes

- Restore the header and footer in the React Router-only starter when examples are enabled. ([#426](https://github.com/TanStack/cli/pull/426))

## 0.72.2

### Patch Changes

- Report failed dependency installation after adding an add-on and show how to retry it. ([#588](https://github.com/TanStack/cli/pull/588))

- Exit with an error when `tanstack add` stops because the app has uncommitted Git changes. ([#587](https://github.com/TanStack/cli/pull/587))

- Use `gpt-image-2.5-flare` instead of the retired `gpt-image-1` in the AI add-on's image generation route. ([#589](https://github.com/TanStack/cli/pull/589))

- Update Paraglide add-on and correct message folder path in README ([#590](https://github.com/TanStack/cli/pull/590))

- Scope starter code styles to page content so they do not obscure the Router Devtools panel. ([#608](https://github.com/TanStack/cli/pull/608))

- Use Tailwind theme utilities while preserving existing scaffold color variables for add-ons and light and dark themes. ([#432](https://github.com/TanStack/cli/pull/432))

## 0.72.1

### Patch Changes

- Upgrade Nitro to 3.0.261211-rc in the Nitro, Railway, Render, and Vercel deployment templates, so Vitest in generated apps exits right after the tests finish instead of waiting 10 seconds. ([#599](https://github.com/TanStack/cli/pull/599))

- Use the current Start server function validator API in the generated Shopify storefront so new Shopify apps no longer fail with `inputValidator is not a function`. ([#596](https://github.com/TanStack/cli/pull/596))

## 0.72.0

### Minor Changes

- Add an optional Ultracite preset to the Biome toolchain for React and Solid apps. Keep the existing recommended Biome configuration as the default. ([#585](https://github.com/TanStack/cli/pull/585))

- Add a React Elysia and Eden Treaty integration with a same-origin typed API route and greeting demo. ([#573](https://github.com/TanStack/cli/pull/573))

- Allow compatible add-ons during Router-only app creation, including interactive selection. Declare Router-only support explicitly and reject Start-dependent add-ons instead of silently dropping requested integrations. ([#584](https://github.com/TanStack/cli/pull/584))

- Add the optional Themer integration for React Start, preserving saved light, dark and system preferences before hydration and across browser tabs. ([#569](https://github.com/TanStack/cli/pull/569))

- Add a standalone Prettier toolchain for React and Solid apps, available with `--toolchain prettier` or `tanstack add prettier`. ([#571](https://github.com/TanStack/cli/pull/571))

### Patch Changes

- Make React apps generated with the AI add-on and the Biome toolchain pass `npm run lint`. Biome now parses Tailwind directives in CSS files, and the AI demo files no longer trip Biome's recommended rules. ([#605](https://github.com/TanStack/cli/pull/605))

- Fix ESLint errors in generated React apps that use the AI or Store add-on. ([#606](https://github.com/TanStack/cli/pull/606))

- Keep unsent text when closing and reopening the generated React app's AI assistant. ([#602](https://github.com/TanStack/cli/pull/602))

- Rebuild the React AI add-on's floating "AI Assistant" on the ([#509](https://github.com/TanStack/cli/pull/509))
  `@tanstack/ai-react/ui` `createChatHook` registry pattern. The assistant now
  registers layout/message/input chrome plus text and `recommendGuitar` tool
  components instead of hand-rolling message rendering, matching the newer
  react-ui chat architecture. Behaviour and styling are unchanged; the guitar
  recommendation card still renders inline.

- Give the AI image and recipe demo controls accessible names and declare the button types in the AI demos. ([#604](https://github.com/TanStack/cli/pull/604))

- Capture add-on dependency attribution from rendered package templates. Pass `onAddOnDependencies` to `createApp` and give the resulting list to `computeAttribution` to include conditional dependencies and distinguish runtime dependencies from dev dependencies. ([#603](https://github.com/TanStack/cli/pull/603))

- Generate Better Auth tables and configure its adapter when Drizzle or Prisma is selected. ([#568](https://github.com/TanStack/cli/pull/568))

  Require Better Auth 1.7.18 or newer so newly generated auth setups exclude the known vulnerable older versions.

- Generate React and Solid starters that pass their Biome lint checks. Use Router's nonce-aware theme script helper in React and set the default document language in Solid. ([#570](https://github.com/TanStack/cli/pull/570))

- Mark the generated PostgreSQL and MySQL `DATABASE_URL` for Drizzle and Prisma as a placeholder and link to setup docs. ([#595](https://github.com/TanStack/cli/pull/595))

- Finish pending rebuild writes before dev watch removes its temporary directory during shutdown. ([#563](https://github.com/TanStack/cli/pull/563))

- Fix generated Drizzle configuration types and use the current Start server function validator API. ([#566](https://github.com/TanStack/cli/pull/566))

- Declare an empty favicon in React and Solid Start scaffolds so browsers do not request a missing favicon.ico. ([#583](https://github.com/TanStack/cli/pull/583))

- Associate the generated React Form demo text field with its label so clicking the label focuses the input. ([#559](https://github.com/TanStack/cli/pull/559))

- Configure the Paraglide add-on with TanStack Router URL rewrites and request-scoped server middleware. ([#503](https://github.com/TanStack/cli/pull/503))

- Use `gemini-3.8-flash` instead of the retired `gemini-2.0-flash-exp` in the generated AI chat routes (AI add-on, resume and events examples). ([#562](https://github.com/TanStack/cli/pull/562))

- Report a failed TanStack Intent setup without claiming that agent guidance was written. ([#561](https://github.com/TanStack/cli/pull/561))

- Replace the deprecated Neon Vite plugin with explicit database setup instructions, keeping app startup free of automatic database provisioning. ([#581](https://github.com/TanStack/cli/pull/581))

- Match the React Biome configuration schema to the installed Biome version. ([#427](https://github.com/TanStack/cli/pull/427))

- Set the document language to the active Paraglide locale in generated React Router apps. ([#601](https://github.com/TanStack/cli/pull/601))

- Generate a Workers server entry for the React Sentry add-on when targeting Cloudflare. Update the Neon demo to use the current Start validator API. ([#567](https://github.com/TanStack/cli/pull/567))

- Generate valid build and development scripts for React apps with the Sentry add-on and fix the demo route’s error type. ([#560](https://github.com/TanStack/cli/pull/560))

- Update the generated React Table demo to use the v9 APIs for filtering, sorting, and pagination. ([#565](https://github.com/TanStack/cli/pull/565))

- Allow Tailwind box-sizing utilities to override the default reset in generated React and Solid apps. ([#564](https://github.com/TanStack/cli/pull/564))

- Declare the router core peer dependency when React or Solid router devtools are included in a generated app. ([#482](https://github.com/TanStack/cli/pull/482))

## 0.71.15

### Patch Changes

- Skip Intent setup when dependency installation is skipped, and print the package-manager-specific follow-up instead of claiming agent guidance was configured. ([#496](https://github.com/TanStack/cli/pull/496))

- Correct the generated Nitro server command and deployment directory to match its .output build artifacts. ([#555](https://github.com/TanStack/cli/pull/555))

- Preserve ignored existing files when merging add-ons, including pnpm registry settings, and ask before overwriting them. ([#554](https://github.com/TanStack/cli/pull/554))

## 0.71.14

### Patch Changes

- Preserve speaker and talk page context in the events example chat. ([#550](https://github.com/TanStack/cli/pull/550))

## 0.71.13

### Patch Changes

- Use an available Claude model in the Solid tanchat example instead of the retired Claude 3 Opus model. ([#543](https://github.com/TanStack/cli/pull/543))

## 0.71.12

### Patch Changes

- Refresh the registered framework on each dev-watch rebuild so later edits reach the generated app without accumulating stale framework entries. ([#546](https://github.com/TanStack/cli/pull/546))

## 0.71.11

### Patch Changes

- Keep optional pnpm version detection from aborting project generation. Failed or malformed probes retain the compatible plain dlx command in Node, edge and add-to-app flows. ([#545](https://github.com/TanStack/cli/pull/545))

- Add command-specific build approvals for Storybook's esbuild installation on pnpm 10.2 and newer. Older and unknown target versions retain the compatible plain dlx command. Add-on and starter command definitions can declare requested build approvals, with version-aware planning shared by create and add-to-existing-app flows. ([#521](https://github.com/TanStack/cli/pull/521))

## 0.71.10

### Patch Changes

- Approve the Gemini SDK install scripts in AI, Events and Resume projects so fresh pnpm 11 installs succeed without interactive build approval. Update Content Collections in Events and Resume to support the generated TypeScript 6 dependency and preserve normal npm peer checks. ([#541](https://github.com/TanStack/cli/pull/541))

## 0.71.9

### Patch Changes

- Fix Events and Resume assistant rendering and subscription cleanup, and align their generated types and content collection configuration with current dependencies. ([#446](https://github.com/TanStack/cli/pull/446))

## 0.71.8

### Patch Changes

- Fix the Sentry add-on homepage link for React and Solid to use sentry.io. ([#413](https://github.com/TanStack/cli/pull/413))

## 0.71.7

### Patch Changes

- Write pnpm native build approvals to pnpm-workspace.yaml for pnpm 11 while retaining package.json approvals for pnpm 9 and 10. Preserve existing workspace configuration when adding integrations. ([#485](https://github.com/TanStack/cli/pull/485))

  Keep ordinary pnpm 9 dependency additions working when creating a new standalone workspace, without changing existing monorepo root checks or explicit project settings.

## 0.71.6

### Patch Changes

- Include Zod in the Strapi add-on and use the current Start server-function validator API. Handle unknown router errors safely. ([#415](https://github.com/TanStack/cli/pull/415))

## 0.71.5

### Patch Changes

- Use the shared router factory in React and Solid router-only apps so customizations are applied and registration stays in one place. Add a browser Query provider when Query is added to a router-only app, without importing Start SSR dependencies. ([#481](https://github.com/TanStack/cli/pull/481))

  Allow pnpm to update the lockfile when adding dependencies to an existing app in CI.

## 0.71.4

### Patch Changes

- Keep the AI chat and media demos compatible with the current SDK, including thread IDs, inferred message types and complete image options. Fix the Store devtools event map and guitar navigation used by the AI demo, and omit empty pnpm settings while preserving add-on build approvals. ([#525](https://github.com/TanStack/cli/pull/525))

## 0.71.3

### Patch Changes

- Publish only built files and package metadata, leaving sources and tests out of the installed package. ([#515](https://github.com/TanStack/cli/pull/515))

## 0.71.2

### Patch Changes

- Keep appended add-on files on separate lines when existing content has no final newline, in both Node and edge generation. ([#396](https://github.com/TanStack/cli/pull/396))

## 0.71.1

### Patch Changes

- Generate the route tree of new Start apps on Vite with `vite build` instead of `tsr generate`, which leaves out the Start `Register` block. ([#526](https://github.com/TanStack/cli/pull/526))

- Use the Zod 4 URL validator in the React T3Env add-on, matching the Solid add-on. ([#391](https://github.com/TanStack/cli/pull/391))

## 0.71.0

### Minor Changes

- Add first-class Rsbuild build tool support for React and Solid TanStack Start and ([#505](https://github.com/TanStack/cli/pull/505))
  router-only scaffolds, including Tailwind and ESLint/Biome toolchains.

## 0.70.1

### Patch Changes

- Use the supported npm response format and resolve current versions for each generated project so long-running builders pick up new releases. ([#517](https://github.com/TanStack/cli/pull/517))

## 0.70.0

### Minor Changes

- Add Gold partner deployment targets for Render and Vercel to React and Solid ([#507](https://github.com/TanStack/cli/pull/507))
  scaffolds. Render generates package-manager-aware Blueprint commands, while
  Vercel generates explicit framework detection and Nitro Build Output API
  support.

### Patch Changes

- Wire TanStack Intent up in on-demand discovery mode instead of writing the full ([#497](https://github.com/TanStack/cli/pull/497))
  skill-to-task mapping table into `AGENTS.md`. Generated projects previously got
  an `install --map` block listing every skill for every installed package — 99
  lines in a default app, growing with each add-on — which every agent re-read on
  every invocation. Plain `install` emits a 10-line pointer telling the agent to
  run `intent list` and `intent load <package>#<skill>` when a task actually calls
  for one. The "next steps" output now shows those two commands, rendered for the
  project's package manager.

- Drop unused React Query imports from the generated React `router.tsx`. The ([#498](https://github.com/TanStack/cli/pull/498))
  `tanstack-query` branch imported `ReactNode`, `QueryClient` and the
  `TanstackQueryProvider` default export whenever the add-on was enabled, but
  `ReactNode` and `TanstackQueryProvider` are only referenced inside the tRPC
  `Wrap` block and `QueryClient` was never referenced at all. Generated projects
  set `noUnusedLocals: true`, so a fresh scaffold shipped code that violates its
  own tsconfig. The two tRPC-only imports are now gated behind
  `addOnEnabled.tRPC` and the `QueryClient` import is removed.

- Drop two dead imports from the generated tRPC integration. `api.trpc.$.tsx` ([#498](https://github.com/TanStack/cli/pull/498))
  imported `createServerFileRoute` from `@tanstack/react-start/server`, but the
  route was already migrated to `createFileRoute(...)({ server: { handlers } })`
  and that symbol is no longer exported, so the leftover import was both unused
  and unresolvable. The tRPC branch of `root-provider.tsx` imported
  `QueryClientProvider`, which it never renders —
  `setupRouterSsrQueryIntegration` supplies the query client. Generated projects
  set `noUnusedLocals: true`, so both showed up as errors in a fresh scaffold.

## 0.69.2

### Patch Changes

- Remove `memfs` from the published runtime dependencies by reusing the internal in-memory environment. ([#501](https://github.com/TanStack/cli/pull/501))

## 0.69.1

### Patch Changes

- Fix pnpm 11 build approvals for Prisma and Netlify projects, make generated Prisma MySQL apps use their configured `DATABASE_URL`, and update the Prisma demo to current server-function and package-script APIs. ([#492](https://github.com/TanStack/cli/pull/492))

## 0.69.0

### Minor Changes

- Add a `--blank` project preset that creates a production-ready one-route app ([#488](https://github.com/TanStack/cli/pull/488))
  without starter UI, Tailwind, devtools, test tooling, Intent setup, or unused
  public assets. Pass `--intent` to opt local coding-agent skill mappings back in.
  Also move integration-specific dependencies to their owning add-ons and stop
  shipping an unused test stack in standard Start projects. Explicit styling and
  deployment add-ons remain composable with the blank preset, including when
  added later.

### Patch Changes

- Modernize the Clerk and WorkOS add-ons with their full-stack TanStack Start SDKs, ([#490](https://github.com/TanStack/cli/pull/490))
  update Railway projects for Railpack, and use safer Sentry defaults. Secret
  environment values are no longer stored in `.cta.json` or overwritten by
  `tanstack add`, and pnpm 11 projects receive the build approvals their selected
  integrations require.

## 0.68.5

### Patch Changes

- Order partner integrations by sponsorship tier and rotate integrations within each tier for every CLI run. ([#486](https://github.com/TanStack/cli/pull/486))

## 0.68.4

### Patch Changes

- Fix Worker usage by adding a provider-based `@tanstack/create/worker` entry that avoids importing the full generated create manifest at startup. ([#477](https://github.com/TanStack/cli/pull/477))

## 0.68.3

### Patch Changes

- Add a Worker-safe edge export backed by a build-time generated template and add-on manifest. ([#475](https://github.com/TanStack/cli/pull/475))

## 0.68.2

### Patch Changes

- Keep the generated route tree tracked in new React and Solid apps and run route generation once during scaffold. ([#464](https://github.com/TanStack/cli/pull/464))

## 0.68.1

### Patch Changes

- Keep the generated AI assistant demo panel inside the viewport. ([#459](https://github.com/TanStack/cli/pull/459))

- Normalize generated demo pages to use the base template styling instead of bespoke full-page gradients and mismatched color treatments. ([#461](https://github.com/TanStack/cli/pull/461))

- Ignore the generated route tree in new React and Solid app gitignores. ([#460](https://github.com/TanStack/cli/pull/460))

## 0.68.0

### Minor Changes

- feat(create): add React PowerSync scaffolding add-on ([#448](https://github.com/TanStack/cli/pull/448))

  `tanstack add powersync` (or `--add-ons powersync` on `tanstack create`)
  wires the PowerSync Web SDK into a React TanStack Start app:

  - `@powersync/web` + `@powersync/react` + `@journeyapps/wa-sqlite`
    dependencies and a Vite plugin that excludes `@powersync/web` from
    `optimizeDeps` and emits ES-module workers (required for the
    WA-SQLite VFS).
  - A `PowerSyncProvider` integration that opens a WA-SQLite database
    and connects with `disableSSRWarning` so SSR doesn't warn.
  - A sample `AppSchema` (todos table) and `BackendConnector` with
    `fetchCredentials` reading `VITE_POWERSYNC_URL` / `VITE_POWERSYNC_TOKEN`
    from `.env.local` and a stubbed `uploadData()` ready for the user's
    upstream write logic.
  - A `/demo/powersync` route that inserts rows locally and renders
    live `useQuery` results plus connection status, so the scaffold
    works zero-config and shows the SDK is wired up before any
    PowerSync instance is configured.

## 0.67.0

### Minor Changes

- Auto-generated changeset from semantic commits on main.

  - feat(create): add React PowerSync scaffolding add-on (#407) (8f24af5)

## 0.66.0

### Minor Changes

- feat(cli, create): add Shopify storefront add-on + storefront template ([`814d222`](https://github.com/TanStack/cli/commit/814d222ac04e839eabe56abce5dcbe66d751c5d8))

  Headless Shopify support for TanStack Start apps, scaffold-ready and
  runtime-portable. The pitch: prove that TanStack Start is a first-class
  target for Shopify, not just Next.js Commerce or Hydrogen.

  **`shopify` add-on** — additive. `tanstack add shopify` mounts `/shop/*`
  routes alongside an existing app without touching the home page. Includes:

  - Storefront API client (server-only fetch via `createServerFn`, public
    token by default + optional private token for higher rate limits and
    buyer-IP forwarding).
  - Hand-written GraphQL queries with hydrogen-react types (type-only;
    zero runtime weight).
  - httpOnly cookie cart (`tanstack_cart_id`) + React Query single-key
    cache + optimistic updates with module-level mutation counter to
    batch invalidations during rapid clicks.
  - Hydrogen-demo parity routes: shop landing, product detail (with
    variants + availability), collections, cart, search, Shopify CMS
    pages, policies.
  - Hydrogen-stock UI components (ProductCard, VariantSelector,
    AddToCartButton, CartLineItem, CartSummary, ShopImage with CDN
    transforms, Money via Intl) themed with six CSS custom properties
    for easy reskinning.
  - Header cart-count badge via the `header-user` integration slot.
  - Shopify-hosted checkout (redirect to `cart.checkoutUrl`).
  - **Optional Customer Account API** behind a `customerAccount` select
    option. Hand-rolled OAuth 2.1 PKCE with `.well-known` discovery
    cached in module memory (no usable npm client exists yet),
    HMAC-signed httpOnly session cookies (HS256), lazy token refresh,
    account dashboard / orders / order detail / addresses routes — all
    EJS-guarded so the files only emit when enabled.

  **`shopify-storefront` template** — storefront-first.
  `tanstack create my-shop --template shopify-storefront` cascades the
  `shopify` add-on (which cascades `tanstack-query`) and replaces the
  home route with a polished landing (hero + featured collections + best
  sellers grid).

  **Zero-config first run.** Defaults to Shopify's public Hydrogen demo
  store (`hydrogen-preview.myshopify.com`) so the storefront renders
  real products immediately. Override the four env vars in `.env.local`
  (or your deploy target's dashboard) to point at your store. Demo
  defaults are baked into source as fallbacks, so the experience doesn't
  break when a runtime doesn't load `.env` files into `process.env`.

  **Portable.** Cookie ops via `@tanstack/react-start/server`; crypto via
  Web Crypto (`crypto.subtle`); generic `CDN-Cache-Control` for browse
  (`s-maxage=300, stale-while-revalidate=600`) and `private, no-store`
  for cart. Works on Node, Cloudflare Workers, Shopify Oxygen (just
  Workers), Vercel, Netlify, Bun, Deno.

  **Header layout fix.** While the cart-count badge is the new
  right-aligned action, the base scaffold's `Header` was placing the
  social icons left-of-center on `sm+`. Reordered the JSX so navigation
  sits between the logo and the right-side actions in DOM order, with
  one mobile-only `order-3` to keep `flex-wrap` putting nav on its own
  row. Result: logo → nav → (auto-spaced) → cart/social/theme on every
  breakpoint, and a more sensible reading order for screen readers.

## 0.65.0

### Minor Changes

- feat(cli, create): close the gap between `tanstack create` and shipping a real app ([#445](https://github.com/TanStack/cli/pull/445))

  A bundle of UX improvements aimed at beginners (especially those coming from Next.js) and the AI agents they pair with:

  - **Tailored post-creation next steps.** The scaffold completion message now lists the env vars you still need to fill in `.env.local`, links the docs for each shipping-critical integration you picked (auth, database, ORM, deployment), and surfaces the Intent-wired AGENTS.md / CLAUDE.md with concrete prompt examples.
  - **Pre-creation review screen.** After interactive prompts, the CLI shows a categorized summary (auth, database, ORM, deploy, other) and asks for confirmation before writing files. Conflicting selections (two auth providers, two ORMs, etc.) are flagged in the same step.
  - **`.env.example` generation.** A checked-in `.env.example` is now derived from the env-var schemas of selected add-ons, with descriptions and a `(required)` marker. Plays nicely with add-ons that ship their own `_dot_env.example.append`.
  - **Better add-on descriptions.** Concept-first one-liners replace generic "Add X to your application." Reads like a menu instead of a list of brand names.
  - **Deployment quickstarts.** Each `--deployment` host (Netlify, Cloudflare, Railway, Nitro) now contributes its own README section explaining the actual steps to ship — push, dashboard URL, env var sync.
  - **Clerk demo route parity.** Clerk's scaffold now ships a proper sign-in flow (matching Better Auth's depth) using Clerk's prebuilt components, plus a richer README with route-protection patterns and a production checklist.
  - **Intent install passes `--map`.** The auto-invoked `intent install` now writes explicit task→skill mappings into the agent config instead of relying on runtime discovery, so agents see directly which skill matches which task.
  - **`tanstack clean-demos` command.** A new subcommand removes leftover `demo.*` and `example.*` files (and prunes empty `routes/demo`/`routes/example` directories) so a beginner can ship without the scaffold's training wheels.

## 0.64.0

### Minor Changes

- feat(cli): auto-install TanStack Intent during scaffolding ([#442](https://github.com/TanStack/cli/pull/442))

  `tanstack create` and `tanstack add` now run `npx @tanstack/intent install`
  after dependency installation, wiring up skill mappings for coding agents.
  The behavior is controlled by a new `--intent` / `--no-intent` flag (default
  on) and persists to `.cta.json` so subsequent `add` invocations honor the
  original choice. Failures are surfaced as warnings instead of aborting the
  scaffold.

## 0.63.9

### Patch Changes

- fix(create): correct netlify.toml key, eslint scripts, and missing eslint dep ([`e38729f`](https://github.com/TanStack/cli/commit/e38729fe0b6a16e8d34417d2334baf2b2db94942))

  - The generated `netlify.toml` for both React and Solid used `dir` under
    `[build]`, which is not a valid Netlify configuration key. Per Netlify's
    TanStack Start guide it must be `publish`. Closes #423.
  - The eslint toolchain had `format` and `check` scripts swapped: `format`
    ran prettier in read-only mode while `check` mutated files. Swap them so
    `format` writes (`prettier --write . && eslint --fix`) and `check` is
    read-only (`prettier --check .`). Closes #403.
  - `@tanstack/eslint-config` lists `eslint` as a peer dependency, so eslint
    was not installed by package managers that don't auto-install peers. Add
    `eslint` to `devDependencies` in the eslint toolchain. Closes #417.

## 0.63.8

### Patch Changes

- fix(cli): require Node.js >=20 and surface a clear error on older runtimes ([#438](https://github.com/TanStack/cli/pull/438))

  Older Node versions (e.g. Node 16) lack `events.addAbortListener`, which is
  used transitively by the CLI. Running on those versions produced a cryptic
  `SyntaxError: ... does not provide an export named 'addAbortListener'` during
  module instantiation. Both packages now declare `engines.node: ">=20"` so
  package managers warn at install time, and the CLI bin performs an early
  runtime check that prints an actionable message before any modules load.

  Closes #433

## 0.63.7

### Patch Changes

- chore: bump solid base and example to vite 8 ([#437](https://github.com/TanStack/cli/pull/437))

## 0.63.6

### Patch Changes

- Auto-generated changeset from semantic commits on main.

  - chore: update to TS6.0, fix deprecated tsconfig options (#421) (847b396)

## 0.63.5

### Patch Changes

- Fix demo/example files leaking into projects when users opt out of demo pages. ([#434](https://github.com/TanStack/cli/pull/434))

  - Strip add-on demo support files in `src/lib/`, `src/hooks/`, `src/data/`, `src/components/`, `src/store/`, and any `demo.*` / `demo-*` / `example.*` / `example-*` files.
  - Strip example image assets under `public/`.
  - Generate a minimal base starter (no Header, Footer, ThemeToggle, about page, or styled index page) when declining demo/example pages.
  - Render Better Auth header-user component as `null` when its demo route is excluded, instead of linking to a non-existent route.

  Closes #422, #409.

## 0.63.4

### Patch Changes

- Add anonymous CLI telemetry with command and step tracking, a hidden `--agent` flag for agent-originated invocations, first-run disclosure, and opt-out controls via config, env vars, and `tanstack telemetry` commands. ([`bfcd6f5`](https://github.com/TanStack/cli/commit/bfcd6f566f4376891faa977ad61046c3a1880c7a))

  Deprioritize the Neon add-on in create flows without removing support for the add-on itself.

## 0.63.3

### Patch Changes

- Upgrade to Vite 8 and replace `vite-tsconfig-paths` plugin with native `resolve.tsconfigPaths` option. Fix `useStore` call in AI assistant add-on to pass required selector function. ([#428](https://github.com/TanStack/cli/pull/428))

## 0.63.2

### Patch Changes

- Fix Tanstack Query Integration ([#418](https://github.com/TanStack/cli/pull/418))

## 0.63.1

### Patch Changes

- Fix the Neon add-on Vite plugin template to use the `postgres` export from `vite-plugin-neon-new` so newly scaffolded apps start without import errors and avoid deprecated plugin package warnings. ([`ddfaaaa`](https://github.com/TanStack/cli/commit/ddfaaaac81cdc60965052b82da1f1482155c560c))

## 0.63.0

### Minor Changes

- Update all template dependencies to latest versions. All `@tanstack/*` packages now use `"latest"` in templates and are resolved to pinned exact versions at project generation time via the npm registry. Third-party packages (vite, biome, sentry, clerk, convex, trpc, orpc, drizzle, prisma, zod, etc.) are updated to their current latest semver ranges and standardized across all add-ons. ([`5f47a05`](https://github.com/TanStack/cli/commit/5f47a05d5b00376710945609770a10bf17722661))

## 0.62.3

### Patch Changes

- Auto-generated changeset from semantic commits on main.

  - fix(ci): use direct changeset publish args (b6f5ff5)

## 0.62.2

### Patch Changes

- Make the default base starter minimal (Home + About) for React and Solid, and add a new `blog` template option for both frameworks. ([`f33f8d4`](https://github.com/TanStack/cli/commit/f33f8d4954d9ad6771871257a4e1e58feee9b34d))

  Interactive `create` now prompts for a template when one is not provided, and template id resolution prefers the selected framework when ids overlap.

- Add pnpm build approvals for `esbuild` and `lightningcss` in base app templates and preserve `pnpm.onlyBuiltDependencies` when add-ons add their own entries. ([`16fcd67`](https://github.com/TanStack/cli/commit/16fcd674c0f74c1c62cf97b0042060d5a51981ef))

## 0.62.1

### Patch Changes

- Bump `@content-collections/mdx` in the React base template to `^0.2.2` so new projects install cleanly with React 19. ([`b54e202`](https://github.com/TanStack/cli/commit/b54e202ce56f2aa78a416634155bc22f0cb5cc46))

## 0.62.0

### Minor Changes

- This release pulls together a large batch of improvements across the CLI and scaffolding engine since the last versioning pass. ([`154b25e`](https://github.com/TanStack/cli/commit/154b25eec9a13b9718c44cbed6cb3c8566f2fb11))

  - Modernizes and refreshes the generated React/Solid template experience, including updated starter content and stronger defaults.
  - Improves create flows with better option normalization, stronger guardrails around target directories, and clearer compatibility behavior in router-only mode.
  - Expands scaffolding ergonomics with examples toggles, improved add-on/config handling, and reliability fixes across package-manager and cross-platform paths.
  - Strengthens test and release confidence via e2e/release workflow hardening and broader smoke coverage.
  - Streamlines product surface area by removing the local `create-ui` package and `--ui` command paths from the CLI; visual setup now lives at `https://tanstack.com/builder`.
  - Cleans up docs and custom CLI examples to match the current terminal-first workflow and Builder guidance.

## 0.61.6

### Patch Changes

- Improve the Strapi add-on scaffolding for reliability. ([#323](https://github.com/TanStack/cli/pull/323))

  - Remove brittle post-create shell automation that attempted to clone and bootstrap a sibling Strapi server.
  - Fix Strapi article detail routing to use a consistent file-based route path.
  - Update Strapi add-on guidance to document manual/hosted Strapi setup expectations.

## 0.61.5

### Patch Changes

- Add a continuous development workflow for custom add-on authors. ([`b3cc585`](https://github.com/TanStack/cli/commit/b3cc5851d2b81613e3b024eb7981c440ee5183af))

  - Add `tanstack add-on dev` to watch project files and continuously refresh `.add-on` outputs.
  - Rebuild `.add-on` assets and `add-on.json` automatically when source files change.
  - Document the new add-on development loop in the custom add-on guide.

- Improve scaffold customization and custom add-on authoring flow. ([`5fbf262`](https://github.com/TanStack/cli/commit/5fbf262fe3a0d070e6a78fa2f2a920b176b84480))

  - Add `--examples` / `--no-examples` support to include or omit demo/example pages during app creation.
  - Prompt for add-on-declared environment variables during interactive create and seed entered values into generated `.env.local`.
  - Ensure custom add-on/starter metadata consistently includes a `version`, with safe backfill for older metadata files.
  - Align bundled starter/example metadata and docs with current Start/file-router behavior.

## 0.61.4

### Patch Changes

- Update the React Paraglide Vite plugin strategy to include `baseLocale` alongside `url`, preventing missing-locale routing/rendering errors in generated apps. ([`164522e`](https://github.com/TanStack/cli/commit/164522e444188e83710fc599304132de8cb379e6))

- Improve CLI compatibility and scaffold behavior for legacy router-first workflows. ([`2949819`](https://github.com/TanStack/cli/commit/2949819058b4d4b1760be683ef29bfd459ddb28b))

  - Add safer target directory handling by warning before creating into non-empty folders.
  - Support explicit git initialization control via `--git` and `--no-git`.
  - Restore router-only compatibility mode with file-based routing templates (without Start-dependent add-ons/deployments/starters), while still allowing toolchains.
  - Default `create-tsrouter-app` to router-only compatibility mode.
  - Remove stale `count.txt` ignore entries from base templates.

  Also expands starter documentation with clearer creation, maintenance, UI usage, and banner guidance.

## 0.61.3

### Patch Changes

- Improve generated React scaffold reliability and default lint ergonomics. ([`cc5857c`](https://github.com/TanStack/cli/commit/cc5857c5c212132852f37878e039071c5a9b1ac5))

  - Migrate React template imports to package `imports` aliases (`#/*`) while preserving `@/*` compatibility during transition.
  - Harden eslint toolchain templates for fresh apps by avoiding known parser/project and resolver issues.
  - Fix generated shadcn utility import style for stricter eslint configs.
  - Improve TanStack Form demo select contrast in dark mode.

## 0.61.2

### Patch Changes

- Improve generated app reliability and CLI compatibility. ([`791bef6`](https://github.com/TanStack/cli/commit/791bef6b5472df5b5e2bffe5c1714c4052a97ac3))

  - Fix React Query provider scaffolding (including Query + tRPC combinations) so generated apps build correctly.
  - Fix Prisma add-on package template rendering by exposing package-manager execute helper in `package.json.ejs` context.
  - Restore `--tailwind` and `--no-tailwind` as deprecated compatibility flags that are accepted but ignored with clear warnings.
  - Align CLI/docs examples with the current Tailwind-always-on behavior.
  - Update Convex demo import to type-only `Id` import to avoid runtime resolution issues.

## 0.61.1

### Patch Changes

- add missing .js extensions to ESM imports ([#369](https://github.com/TanStack/cli/pull/369))

## 0.61.0

### Minor Changes

- Add PostHog add-on ([#317](https://github.com/TanStack/cli/pull/317))

## 0.60.1

### Patch Changes

- Pin the React Sentry add-on to `@sentry/tanstackstart-react@10.34.0` to avoid a Nitro production build failure introduced in newer Sentry versions. ([`ab740ed`](https://github.com/TanStack/cli/commit/ab740ed2c5510a3266065aa98c8afe3093ea0034))

## 0.60.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

- feat: case-insensitive add-on lookup with typo suggestions

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

### Patch Changes

- fix(create): ignore transient vitest unconfig files in templates

  Fixes #345

- fix(create): bump Tailwind deps for Vite 7 compatibility

  Fixes #332

- ci: Version Packages (#346)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#339)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#349)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#341)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

- ci: Version Packages (#338)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix(create): allow better-sqlite3 builds in pnpm templates

  Set pnpm.onlyBuiltDependencies for React Drizzle and Prisma SQLite templates so better-sqlite3 native bindings build correctly in generated apps.

  Fixes #321

- fix(create): normalize add-to-app output paths on Windows

  Normalize generated and deleted output file paths to project-relative keys before compare/write/delete, preventing duplicated path segments when Windows drive letters are missing.

  Fixes #329

- chore: remove unused Provider function from tanstack-query template (#272)

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#347)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix(create): normalize generated src js/jsx extensions for TypeScript

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- ci: Version Packages (#337)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.59.4

### Patch Changes

- Allow `better-sqlite3` build scripts in generated pnpm projects when using the React Drizzle or Prisma SQLite add-ons, preventing runtime native binding errors. ([`dbd3086`](https://github.com/TanStack/cli/commit/dbd308621464d14bbc03158b2972fd061ea6ccb1))

- Fix `tanstack add` on Windows when generated output paths lose the drive letter, preventing duplicated project paths from being written. ([`4f7c925`](https://github.com/TanStack/cli/commit/4f7c9255f365b1993ec91ac447dfcbfe6dd4903d))

## 0.59.3

### Patch Changes

- Update generated React and Solid app template dependencies to use `@tailwindcss/vite` and `tailwindcss` `^4.1.18`, fixing incompatibility with Vite 7. ([`a93d7e5`](https://github.com/TanStack/cli/commit/a93d7e5d43bc1db37f2251bf88de7681c9a7387d))

## 0.59.2

### Patch Changes

- Ignore transient `__unconfig*` files in generated React and Solid app `.gitignore` templates to prevent VS Code Vitest Explorer startup errors caused by temporary config files. ([`2f3c4d7`](https://github.com/TanStack/cli/commit/2f3c4d79b1ecdf8b8404d23e7b25bfbbbf77f48f))

## 0.59.1

### Patch Changes

- Normalize add-on source filenames under `src/` to TypeScript extensions when TypeScript is enabled, converting `.js` to `.ts` and `.jsx` to `.tsx`. ([`0f2744e`](https://github.com/TanStack/cli/commit/0f2744ea4675dbc61ff14ebbe57f77438606b26b))

## 0.59.0

### Minor Changes

- feat: case-insensitive add-on lookup with typo suggestions

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

### Patch Changes

- ci: Version Packages (#338)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#337)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- chore: remove unused Provider function from tanstack-query template (#272)

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.58.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

- feat: case-insensitive add-on lookup with typo suggestions

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

### Patch Changes

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#337)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- chore: remove unused Provider function from tanstack-query template (#272)

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

## 0.57.0

### Minor Changes

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

- feat: case-insensitive add-on lookup with typo suggestions

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

### Patch Changes

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- chore: remove unused Provider function from tanstack-query template (#272)

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.56.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

- feat: case-insensitive add-on lookup with typo suggestions

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

### Patch Changes

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- chore: remove unused Provider function from tanstack-query template (#272)

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.55.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

- feat: case-insensitive add-on lookup with typo suggestions

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

### Patch Changes

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- chore: remove unused Provider function from tanstack-query template (#272)

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.54.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

- feat: case-insensitive add-on lookup with typo suggestions

- feat: force TanStack Start with Tailwind CSS always enabled

  - Remove code-router mode and --router-only flag (TanStack Start only)
  - Remove start add-on (baked into base templates)
  - Remove module-federation add-on
  - Force Tailwind CSS to always be enabled
  - Remove --tailwind/--no-tailwind CLI flags
  - Remove selectTailwind and selectTypescript prompts
  - Remove forcedMode parameter (mode always file-router)
  - Simplify template conditionals and hardcode typescript/tailwind values
  - Update README.md.ejs with instructions for removing Tailwind
  - Clean up dead code and unused functions
  - Update all CLI wrappers to show deprecation warnings

### Patch Changes

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- fix(neon): use named import for postgresPlugin (#320)

  The @neondatabase/vite-plugin-postgres package exports postgresPlugin as a
  named export, not a default export. This fixes the SyntaxError when running
  pnpm dev on projects created with the Neon add-on.

  Fixes #318

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports (#324)

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- chore: remove unused Provider function from tanstack-query template (#272)

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows (#319)

## 0.53.2

### Patch Changes

- Add case-insensitive add-on ID matching and "did you mean?" suggestions for typos ([`61011ec`](https://github.com/TanStack/cli/commit/61011ec171283cd6de020e2cb6ac9f943a3aa47b))

- fix: normalize path separators in toCleanPath to fix missing tsconfig.json on Windows ([`2cf6703`](https://github.com/TanStack/cli/commit/2cf6703a082d0441f96f599eab21559b05742f92))

- chore: remove unused Provider function from tanstack-query root-provider template ([`46a4903`](https://github.com/TanStack/cli/commit/46a49033547f7e6c9905f4e94cca07ce0988f63a))

## 0.53.1

### Patch Changes

- fix: resolve Windows path handling in relativePath causing incorrect Clerk imports ([`72049cb`](https://github.com/TanStack/cli/commit/72049cb134f9ecd169da161154899cc84a5c39b8))

## 0.53.0

### Minor Changes

- force tailwind, force typescript ([`337eeba`](https://github.com/TanStack/cli/commit/337eebaafa190de96194910b6c8c9e550ca142fc))

## 0.52.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

### Patch Changes

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.51.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

### Patch Changes

- fix: Update Paraglide JS url (#307)

  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

## 0.50.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

## 0.49.3

### Patch Changes

- fix: do not exclude .ts files in asset transfer ([`30edd20`](https://github.com/TanStack/cli/commit/30edd208fd81b5c501fa42cd476232273ff108d1))

## 0.49.2

### Patch Changes

- Fixed windows \\ delimiter stripping ([`7940300`](https://github.com/TanStack/cli/commit/79403004689817339ec6f6e03c20fb25e841ddb0))
