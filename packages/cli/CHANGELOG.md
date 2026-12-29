# @tanstack/cli

## 0.73.10

### Patch Changes

- Enforce `routerOnly` from `.cta.json` when adding add-ons with `addToApp` and `promptForAddOns` (`tanstack add`), rejecting Start-only add-ons and only offering Router-only compatible add-ons during interactive selection. ([#632](https://github.com/TanStack/cli/pull/632))

- Updated dependencies [[`e52e980`](https://github.com/TanStack/cli/commit/e52e9803594355189592f95ddff97dd714594fce), [`c9eedfe`](https://github.com/TanStack/cli/commit/c9eedfe48ae10be9e87872436ab2b5a2c9eb9faa)]:
  - @tanstack/create@0.73.4

## 0.73.9

### Patch Changes

- Updated dependencies [[`d26c274`](https://github.com/TanStack/cli/commit/d26c274c502fbcf7e74704f31e2a17b3fcc5d218), [`199b9b2`](https://github.com/TanStack/cli/commit/199b9b2df666432cca02986c86ab83d34ceaba32)]:
  - @tanstack/create@0.73.3

## 0.73.8

### Patch Changes

- Updated dependencies [[`3c8b1cc`](https://github.com/TanStack/cli/commit/3c8b1ccb86195671788e42e3b137f90f27a45924), [`38f5ef3`](https://github.com/TanStack/cli/commit/38f5ef3d0059adbe50f5efa71c47f01aa5fb111b)]:
  - @tanstack/create@0.73.2

## 0.73.7

### Patch Changes

- Updated dependencies [[`980cb26`](https://github.com/TanStack/cli/commit/980cb26655bdef305a029768eec23cf265a79d69), [`7f1cd29`](https://github.com/TanStack/cli/commit/7f1cd29d1f0805ff8b0139969db072840583e6cd)]:
  - @tanstack/create@0.73.1

## 0.73.6

### Patch Changes

- Updated dependencies [[`93a5a6b`](https://github.com/TanStack/cli/commit/93a5a6ba83552bcb6b36b85d478d3e231bd505a1)]:
  - @tanstack/create@0.73.0

## 0.73.5

### Patch Changes

- Updated dependencies [[`527b0ae`](https://github.com/TanStack/cli/commit/527b0aedfa76928001d08753f1f635fb64164c6c)]:
  - @tanstack/create@0.72.5

## 0.73.4

### Patch Changes

- Updated dependencies [[`0cc5a34`](https://github.com/TanStack/cli/commit/0cc5a34454405a557d9c5a3f8aba7b5099db25ca)]:
  - @tanstack/create@0.72.4

## 0.73.3

### Patch Changes

- Restore the header and footer in the React Router-only starter when examples are enabled. ([#426](https://github.com/TanStack/cli/pull/426))

- Updated dependencies [[`9d9687a`](https://github.com/TanStack/cli/commit/9d9687a2e62b812c83401c90bf303cbeefe39d15)]:
  - @tanstack/create@0.72.3

## 0.73.2

### Patch Changes

- Update Paraglide add-on and correct message folder path in README ([#590](https://github.com/TanStack/cli/pull/590))

- Updated dependencies [[`d32719e`](https://github.com/TanStack/cli/commit/d32719e56e78e0864b8518209cec3ef83cf82de4), [`ec6782f`](https://github.com/TanStack/cli/commit/ec6782f76389dd0daade23fe0231778bd8827a94), [`cd5ae1b`](https://github.com/TanStack/cli/commit/cd5ae1b8e17544bf8c9633980b0a705bcf4d8464), [`3a3f804`](https://github.com/TanStack/cli/commit/3a3f80479ad4f32e1419a590649761a7b0d2356c), [`2fa6917`](https://github.com/TanStack/cli/commit/2fa69173468208f2f54348b29a9c24f71ef14297), [`de7ea00`](https://github.com/TanStack/cli/commit/de7ea0031d7c76448d52501ef5020409be2da62f)]:
  - @tanstack/create@0.72.2

## 0.73.1

### Patch Changes

- Updated dependencies [[`c4f5817`](https://github.com/TanStack/cli/commit/c4f58170595852a916312f596967581baf2073a5), [`fff3139`](https://github.com/TanStack/cli/commit/fff313989f055e57b2abd7fdedb29d7a43e9f61c)]:
  - @tanstack/create@0.72.1

## 0.73.0

### Minor Changes

- Add an optional Ultracite preset to the Biome toolchain for React and Solid apps. Keep the existing recommended Biome configuration as the default. ([#585](https://github.com/TanStack/cli/pull/585))

- Allow compatible add-ons during Router-only app creation, including interactive selection. Declare Router-only support explicitly and reject Start-dependent add-ons instead of silently dropping requested integrations. ([#584](https://github.com/TanStack/cli/pull/584))

### Patch Changes

- Finish pending rebuild writes before dev watch removes its temporary directory during shutdown. ([#563](https://github.com/TanStack/cli/pull/563))

- Configure the Paraglide add-on with TanStack Router URL rewrites and request-scoped server middleware. ([#503](https://github.com/TanStack/cli/pull/503))

- Generate a Workers server entry for the React Sentry add-on when targeting Cloudflare. Update the Neon demo to use the current Start validator API. ([#567](https://github.com/TanStack/cli/pull/567))

- Declare the router core peer dependency when React or Solid router devtools are included in a generated app. ([#482](https://github.com/TanStack/cli/pull/482))

- Updated dependencies [[`5ef9f1f`](https://github.com/TanStack/cli/commit/5ef9f1fa36895ba8ddff00fb4497e2e7a966e227), [`be557e3`](https://github.com/TanStack/cli/commit/be557e337aa8b5ffa337e556474546b2614f8ade), [`4638535`](https://github.com/TanStack/cli/commit/4638535abc4a8ec230820a442bc6bfdafaa84ba3), [`15cb17b`](https://github.com/TanStack/cli/commit/15cb17b4382c5f82c0b46bbac524900ee949c4b3), [`22f300b`](https://github.com/TanStack/cli/commit/22f300bef1ed419152f86edbd5d1baed10f57e9c), [`24610aa`](https://github.com/TanStack/cli/commit/24610aae3d12a278bfd2f4ee2dd682469c678fc1), [`8308dc8`](https://github.com/TanStack/cli/commit/8308dc8a3ed3d3492b13193f2c119d7b6d40baeb), [`b3e1ab0`](https://github.com/TanStack/cli/commit/b3e1ab09743a475c6e61ee0f64e8b94b65f97828), [`82f31a6`](https://github.com/TanStack/cli/commit/82f31a6529a2d24344860bc2ec7a5d00ebed589b), [`6edbdd8`](https://github.com/TanStack/cli/commit/6edbdd8e6f6dbf97f02a55e74730a52b8ff479c3), [`81d3e99`](https://github.com/TanStack/cli/commit/81d3e99748f10daaf00561a5219fb55199b76668), [`f40a234`](https://github.com/TanStack/cli/commit/f40a234e4163906a3a4522c0074c55780224bee9), [`efb68bd`](https://github.com/TanStack/cli/commit/efb68bdfcf01fa6b52c7cfea1186061f219a3331), [`3058001`](https://github.com/TanStack/cli/commit/305800136e6a2e9fd1e660c749e4fc60221f5081), [`9fe6af8`](https://github.com/TanStack/cli/commit/9fe6af85b1c0029d8f3e244020ce2df25c6ee647), [`40e0043`](https://github.com/TanStack/cli/commit/40e0043707b23b498c6a32950404893817a6f2c3), [`6d6116b`](https://github.com/TanStack/cli/commit/6d6116b98eb134558abaff8849e120a12714b596), [`28cf758`](https://github.com/TanStack/cli/commit/28cf758bc3cfbbf03c35081a6a96a069223c4256), [`1a25242`](https://github.com/TanStack/cli/commit/1a252424fff8bae3fc68d427ac55097088899a7e), [`3074e0d`](https://github.com/TanStack/cli/commit/3074e0d72cc2a3975623763dd290c1139bcacf82), [`deae85f`](https://github.com/TanStack/cli/commit/deae85fb18bdf929c50223bf6fcfe1d08aa6c66a), [`d743ad7`](https://github.com/TanStack/cli/commit/d743ad77d814653e50d61d7863a00d2952503a37), [`d7f86f2`](https://github.com/TanStack/cli/commit/d7f86f27eede2c3b309b4986e37a1560946fc7c8), [`b42d225`](https://github.com/TanStack/cli/commit/b42d225b0070a91bcde79eaec4a59e31b37f889c), [`3c6ba4e`](https://github.com/TanStack/cli/commit/3c6ba4e01f5970c9e53d5b5e75a2fd372ddd3c23), [`d767e4c`](https://github.com/TanStack/cli/commit/d767e4c6364642ff66488828449f56c4f6253bd4), [`000d081`](https://github.com/TanStack/cli/commit/000d08101c381611c22b742e7d17d32a6f852a4d), [`7bd4230`](https://github.com/TanStack/cli/commit/7bd42308bcca1c27329b9d996143aa23b752e7ad), [`2690587`](https://github.com/TanStack/cli/commit/2690587e5220c55147f5d13bc4a73ef10d354544)]:
  - @tanstack/create@0.72.0

## 0.72.16

### Patch Changes

- Use built-in `styleText` for terminal colouring. ([#535](https://github.com/TanStack/cli/pull/535))

- Remove temporary generation directories after failed dev-watch rebuilds as well as successful rebuilds. ([#556](https://github.com/TanStack/cli/pull/556))

- Updated dependencies [[`71e52e4`](https://github.com/TanStack/cli/commit/71e52e4f5d622555b6687a1ba6295e418a9d5469), [`f63f296`](https://github.com/TanStack/cli/commit/f63f296d5ba120c46082d67849e3834f77c4ffc0), [`fac419e`](https://github.com/TanStack/cli/commit/fac419e75086fe64418ed432181b1c387d5c3221)]:
  - @tanstack/create@0.71.15

## 0.72.15

### Patch Changes

- Updated dependencies [[`517c9ef`](https://github.com/TanStack/cli/commit/517c9ef88ce5d5417c914b50bb0d7821bcf18321)]:
  - @tanstack/create@0.71.14

## 0.72.14

### Patch Changes

- Change temp directory creation to use built-in Node utilities. ([#536](https://github.com/TanStack/cli/pull/536))

## 0.72.13

### Patch Changes

- Updated dependencies [[`8afa460`](https://github.com/TanStack/cli/commit/8afa460e27558ef83088f988fef400de2b1cb580)]:
  - @tanstack/create@0.71.13

## 0.72.12

### Patch Changes

- Refresh the registered framework on each dev-watch rebuild so later edits reach the generated app without accumulating stale framework entries. ([#546](https://github.com/TanStack/cli/pull/546))

- Updated dependencies [[`22371df`](https://github.com/TanStack/cli/commit/22371df49d00c9480e310e3167f9ab9a9e1b72e7)]:
  - @tanstack/create@0.71.12

## 0.72.11

### Patch Changes

- Updated dependencies [[`63266c8`](https://github.com/TanStack/cli/commit/63266c82c833af9d1602c3d9d314fcfcbc304eb0), [`0c25fcc`](https://github.com/TanStack/cli/commit/0c25fccf4162d16191c0e02651ce3ec90d77da00)]:
  - @tanstack/create@0.71.11

## 0.72.10

### Patch Changes

- Updated dependencies [[`84c5cb2`](https://github.com/TanStack/cli/commit/84c5cb2566e9c6467acd42ed668a716d76b95797)]:
  - @tanstack/create@0.71.10

## 0.72.9

### Patch Changes

- Updated dependencies [[`dbd9449`](https://github.com/TanStack/cli/commit/dbd9449c14381550888eeec68690aaf824db2ef1)]:
  - @tanstack/create@0.71.9

## 0.72.8

### Patch Changes

- Updated dependencies [[`5f9705e`](https://github.com/TanStack/cli/commit/5f9705e62dacf6b6878cb424d38e85c324592205)]:
  - @tanstack/create@0.71.8

## 0.72.7

### Patch Changes

- Updated dependencies [[`6f6aa46`](https://github.com/TanStack/cli/commit/6f6aa4685220fd544df3a063dc57e29d60448c26)]:
  - @tanstack/create@0.71.7

## 0.72.6

### Patch Changes

- Updated dependencies [[`10c4ed5`](https://github.com/TanStack/cli/commit/10c4ed558f51c5392b3b31809f74ba3839900ec4)]:
  - @tanstack/create@0.71.6

## 0.72.5

### Patch Changes

- Updated dependencies [[`fcff1bf`](https://github.com/TanStack/cli/commit/fcff1bfc904063942f472fd190bd7e6d024375bc)]:
  - @tanstack/create@0.71.5

## 0.72.4

### Patch Changes

- Updated dependencies [[`fb4f148`](https://github.com/TanStack/cli/commit/fb4f1487c115718c5e67ff586ac799b80776cc68)]:
  - @tanstack/create@0.71.4

## 0.72.3

### Patch Changes

- Updated dependencies [[`46ea770`](https://github.com/TanStack/cli/commit/46ea770d6dbb7c3ccecc04b1c002e6ab06c799f5)]:
  - @tanstack/create@0.71.3

## 0.72.2

### Patch Changes

- Updated dependencies [[`6e3e869`](https://github.com/TanStack/cli/commit/6e3e869fd33e792b58b243ec369d4d66ec13eaba)]:
  - @tanstack/create@0.71.2

## 0.72.1

### Patch Changes

- Updated dependencies [[`0db921b`](https://github.com/TanStack/cli/commit/0db921b6b4e9eb9da95dd9310d6a48b0578ba68e), [`d795831`](https://github.com/TanStack/cli/commit/d795831612fdc4bdac659529f0d07e5f09c8ca3a)]:
  - @tanstack/create@0.71.1

## 0.72.0

### Minor Changes

- Add first-class Rsbuild build tool support for React and Solid TanStack Start and ([#505](https://github.com/TanStack/cli/pull/505))
  router-only scaffolds, including Tailwind and ESLint/Biome toolchains.

### Patch Changes

- Updated dependencies [[`da2abe2`](https://github.com/TanStack/cli/commit/da2abe21470a0bfdd1be528c35b2c5874e59a4d2)]:
  - @tanstack/create@0.71.0

## 0.71.1

### Patch Changes

- Updated dependencies [[`1378ada`](https://github.com/TanStack/cli/commit/1378adaea7e45ef9a4f050b87f3616b2c62b1df3)]:
  - @tanstack/create@0.70.1

## 0.71.0

### Minor Changes

- Add Gold partner deployment targets for Render and Vercel to React and Solid ([#507](https://github.com/TanStack/cli/pull/507))
  scaffolds. Render generates package-manager-aware Blueprint commands, while
  Vercel generates explicit framework detection and Nitro Build Output API
  support.

### Patch Changes

- Updated dependencies [[`f537073`](https://github.com/TanStack/cli/commit/f537073fc4ee24b44f3aad545a2ce48b7b48c3cc), [`8863bee`](https://github.com/TanStack/cli/commit/8863bee76fa2e19e14e38fd34278eca01e946c16), [`6f16a8b`](https://github.com/TanStack/cli/commit/6f16a8bb91a7807f3322d3efdb264da1ea82bb18), [`6f16a8b`](https://github.com/TanStack/cli/commit/6f16a8bb91a7807f3322d3efdb264da1ea82bb18)]:
  - @tanstack/create@0.70.0

## 0.70.2

### Patch Changes

- Updated dependencies [[`944f20f`](https://github.com/TanStack/cli/commit/944f20f37d2e3f1433a7a35b50fa8453b595ccf2)]:
  - @tanstack/create@0.69.2

## 0.70.1

### Patch Changes

- Updated dependencies [[`4bb1384`](https://github.com/TanStack/cli/commit/4bb13849454f5dbe126f2f67e87b0367be28bcd7)]:
  - @tanstack/create@0.69.1

## 0.70.0

### Minor Changes

- Add a `--blank` project preset that creates a production-ready one-route app ([#488](https://github.com/TanStack/cli/pull/488))
  without starter UI, Tailwind, devtools, test tooling, Intent setup, or unused
  public assets. Pass `--intent` to opt local coding-agent skill mappings back in.
  Also move integration-specific dependencies to their owning add-ons and stop
  shipping an unused test stack in standard Start projects. Explicit styling and
  deployment add-ons remain composable with the blank preset, including when
  added later.

### Patch Changes

- Updated dependencies [[`75db7e8`](https://github.com/TanStack/cli/commit/75db7e89a0a1125683bc75cca81acb700ef73eff), [`fb59492`](https://github.com/TanStack/cli/commit/fb59492f68aa005fbab9afad0a61aa75e90258bb)]:
  - @tanstack/create@0.69.0

## 0.69.6

### Patch Changes

- Order partner integrations by sponsorship tier and rotate integrations within each tier for every CLI run. ([#486](https://github.com/TanStack/cli/pull/486))

- Updated dependencies [[`0c2c22b`](https://github.com/TanStack/cli/commit/0c2c22bfbbcd5cc65611a9741e13c30365166b82)]:
  - @tanstack/create@0.68.5

## 0.69.5

### Patch Changes

- Updated dependencies [[`f4220b5`](https://github.com/TanStack/cli/commit/f4220b5f05c30342908b0597542f5025a4d9974b)]:
  - @tanstack/create@0.68.4

## 0.69.4

### Patch Changes

- Updated dependencies [[`87c718d`](https://github.com/TanStack/cli/commit/87c718d589c93fd77423693980573c982c53f019)]:
  - @tanstack/create@0.68.3

## 0.69.3

### Patch Changes

- Fix blank project name submissions in interactive create prompts. ([#472](https://github.com/TanStack/cli/pull/472))

## 0.69.2

### Patch Changes

- Fix the interactive create prompt so accepting the current directory does not leak placeholder text into project-name validation. ([#468](https://github.com/TanStack/cli/pull/468))

## 0.69.1

### Patch Changes

- Updated dependencies [[`3811aac`](https://github.com/TanStack/cli/commit/3811aac7468e6df9c6df2df62b3f65d38ccc56a2)]:
  - @tanstack/create@0.68.2

## 0.69.0

### Minor Changes

- Support initializing a project in the current directory from the create prompt or by passing `.` as the project name. ([#458](https://github.com/TanStack/cli/pull/458))

### Patch Changes

- Normalize generated demo pages to use the base template styling instead of bespoke full-page gradients and mismatched color treatments. ([#461](https://github.com/TanStack/cli/pull/461))

- Updated dependencies [[`8f4d144`](https://github.com/TanStack/cli/commit/8f4d144c35495533864412a9ffb3ce36c7b62dae), [`9711cc4`](https://github.com/TanStack/cli/commit/9711cc48999dba96f0ec20b7ba95969a859acd0b), [`691f045`](https://github.com/TanStack/cli/commit/691f045cec982f7a0ac70aef94bd0d46499c9fe6)]:
  - @tanstack/create@0.68.1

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

### Patch Changes

- Updated dependencies [[`e7ca15f`](https://github.com/TanStack/cli/commit/e7ca15f6ff0bee363495c97509dd0ef9f6bc663d)]:
  - @tanstack/create@0.68.0

## 0.67.1

### Patch Changes

- Updated dependencies []:
  - @tanstack/create@0.67.0

## 0.67.0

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

### Patch Changes

- Updated dependencies [[`814d222`](https://github.com/TanStack/cli/commit/814d222ac04e839eabe56abce5dcbe66d751c5d8)]:
  - @tanstack/create@0.66.0

## 0.66.0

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

### Patch Changes

- Updated dependencies [[`83ebd17`](https://github.com/TanStack/cli/commit/83ebd172c2f6d5006b6eae3a08a3b687a3d8f2ca)]:
  - @tanstack/create@0.65.0

## 0.65.0

### Minor Changes

- feat(cli): auto-install TanStack Intent during scaffolding ([#442](https://github.com/TanStack/cli/pull/442))

  `tanstack create` and `tanstack add` now run `npx @tanstack/intent install`
  after dependency installation, wiring up skill mappings for coding agents.
  The behavior is controlled by a new `--intent` / `--no-intent` flag (default
  on) and persists to `.cta.json` so subsequent `add` invocations honor the
  original choice. Failures are surfaced as warnings instead of aborting the
  scaffold.

### Patch Changes

- Updated dependencies [[`37e83fb`](https://github.com/TanStack/cli/commit/37e83fbf324c6d60da09a4f2f268f540c8687d5f)]:
  - @tanstack/create@0.64.0

## 0.64.6

### Patch Changes

- fix(cli): make add-on multiselect keyboard controls discoverable ([#441](https://github.com/TanStack/cli/pull/441))

  Users encountering the add-on multiselect prompt during `tanstack create`
  often didn't realize the entries are checkboxes (toggle with Space) and
  that the selection must be confirmed with Enter. The existing keyboard
  shortcuts note was only shown once per session and could appear before
  single-select prompts where it didn't apply. Now:

  - The "Keyboard Shortcuts" note is shown immediately above every
    multiselect prompt and is no longer shown before single-select prompts.
  - The multiselect message itself includes an inline `(Space to toggle,
Enter to confirm)` hint so the cue is inseparable from the prompt.

## 0.64.5

### Patch Changes

- Updated dependencies [[`e38729f`](https://github.com/TanStack/cli/commit/e38729fe0b6a16e8d34417d2334baf2b2db94942)]:
  - @tanstack/create@0.63.9

## 0.64.4

### Patch Changes

- fix(cli): require Node.js >=20 and surface a clear error on older runtimes ([#438](https://github.com/TanStack/cli/pull/438))

  Older Node versions (e.g. Node 16) lack `events.addAbortListener`, which is
  used transitively by the CLI. Running on those versions produced a cryptic
  `SyntaxError: ... does not provide an export named 'addAbortListener'` during
  module instantiation. Both packages now declare `engines.node: ">=20"` so
  package managers warn at install time, and the CLI bin performs an early
  runtime check that prints an actionable message before any modules load.

  Closes #433

- Updated dependencies [[`0a8be74`](https://github.com/TanStack/cli/commit/0a8be74ff1300ed55c91a50da07312ee1feb478e)]:
  - @tanstack/create@0.63.8

## 0.64.3

### Patch Changes

- Updated dependencies [[`1b2091b`](https://github.com/TanStack/cli/commit/1b2091b8bdaf0e2e90f42cf268e91cbd18d6be3f)]:
  - @tanstack/create@0.63.7

## 0.64.2

### Patch Changes

- Auto-generated changeset from semantic commits on main.

  - chore: update to TS6.0, fix deprecated tsconfig options (#421) (847b396)

- Updated dependencies []:
  - @tanstack/create@0.63.6

## 0.64.1

### Patch Changes

- Fix interactive mode not prompting for all options. ([#435](https://github.com/TanStack/cli/pull/435))

  - Default to interactive mode. Previously, `tanstack create my-app` silently applied defaults for framework, deployment, and install. Opt out with `--yes` / `--non-interactive`.
  - Add framework selection prompt when the CLI supports multiple frameworks and no `--framework` flag is passed.
  - Add "install dependencies now?" prompt when `--no-install` is not passed.
  - Show deployment adapter prompt by default (previously required `showDeploymentOptions: true`).
  - Honor `forcedDeployment` as the default selection in the deployment prompt, so deprecated aliases keep a sensible default.
  - Preserve explicit `--add-ons` arrays instead of overwriting them with the interactive sentinel.

- Updated dependencies [[`e3de582`](https://github.com/TanStack/cli/commit/e3de582f050bff32009d3ebefffbb9ec94a15c92)]:
  - @tanstack/create@0.63.5

## 0.64.0

### Minor Changes

- Add anonymous CLI telemetry with command and step tracking, a hidden `--agent` flag for agent-originated invocations, first-run disclosure, and opt-out controls via config, env vars, and `tanstack telemetry` commands. ([`bfcd6f5`](https://github.com/TanStack/cli/commit/bfcd6f566f4376891faa977ad61046c3a1880c7a))

  Deprioritize the Neon add-on in create flows without removing support for the add-on itself.

### Patch Changes

- Updated dependencies [[`bfcd6f5`](https://github.com/TanStack/cli/commit/bfcd6f566f4376891faa977ad61046c3a1880c7a)]:
  - @tanstack/create@0.63.4

## 0.63.1

### Patch Changes

- Updated dependencies [[`c6bd449`](https://github.com/TanStack/cli/commit/c6bd449c253b28f42af2a8056c0b748ad04f2d2a)]:
  - @tanstack/create@0.63.3

## 0.63.0

### Minor Changes

- Add anonymous CLI telemetry with PostHog-backed command and step tracking, plus first-run disclosure and opt-out controls via config, env vars, and `tanstack telemetry` commands. ([`4176bf3`](https://github.com/TanStack/cli/commit/4176bf371babd896bd5e2c1561aa069e04d5a39e))

## 0.62.5

### Patch Changes

- Updated dependencies [[`a0b407c`](https://github.com/TanStack/cli/commit/a0b407c5bc209d3fe81b19e24e6384a72d8a1b64)]:
  - @tanstack/create@0.63.2

## 0.62.4

### Patch Changes

- Updated dependencies [[`ddfaaaa`](https://github.com/TanStack/cli/commit/ddfaaaac81cdc60965052b82da1f1482155c560c)]:
  - @tanstack/create@0.63.1

## 0.62.3

### Patch Changes

- Wire up TanStack Intent: CI workflows for skill validation and staleness checks, and update skill files to v0.62.1 ([`45c9d23`](https://github.com/TanStack/cli/commit/45c9d239d77967cc075ed8438f0ed22cc01a4555))

## 0.62.2

### Patch Changes

- Updated dependencies [[`5f47a05`](https://github.com/TanStack/cli/commit/5f47a05d5b00376710945609770a10bf17722661)]:
  - @tanstack/create@0.63.0

## 0.62.1

### Patch Changes

- Improve e2e test performance: parallelize tests via Nx caching and `nx affected`, block non-essential assets (images, fonts, media) during test runs, add per-fixture timing logs, make quality gates opt-in per fixture, and move template/router-only tests from `@blocking` to `@matrix`. ([`68489cc`](https://github.com/TanStack/cli/commit/68489cc6cb22c0c0de96b2da5e55f90bc9ba4a38))

## 0.62.0

### Minor Changes

- Add a published skill tree for TanStack CLI workflows and include `skills` in package files so agent guidance ships in npm installs. ([`0cec826`](https://github.com/TanStack/cli/commit/0cec826040a7d2c79d65f47f76effa49a32163db))

## 0.61.1

### Patch Changes

- Auto-generated changeset from semantic commits on main.

  - fix(ci): use direct changeset publish args (b6f5ff5)

- Updated dependencies []:
  - @tanstack/create@0.62.3

## 0.61.0

### Minor Changes

- Remove the built-in MCP server from the CLI by dropping `tanstack mcp` and all MCP transport/tooling code. ([`78e3734`](https://github.com/TanStack/cli/commit/78e373444c5bcaf2ab59d2142e8b8b0cab415bbb))

  Add CLI-native agent introspection commands (`libraries`, `doc`, `search-docs`, `ecosystem`) and JSON output for `create --list-add-ons` / `create --addon-details` so AI agents can rely on CLI commands directly.

### Patch Changes

- Make the default base starter minimal (Home + About) for React and Solid, and add a new `blog` template option for both frameworks. ([`f33f8d4`](https://github.com/TanStack/cli/commit/f33f8d4954d9ad6771871257a4e1e58feee9b34d))

  Interactive `create` now prompts for a template when one is not provided, and template id resolution prefers the selected framework when ids overlap.

- Updated dependencies [[`f33f8d4`](https://github.com/TanStack/cli/commit/f33f8d4954d9ad6771871257a4e1e58feee9b34d), [`16fcd67`](https://github.com/TanStack/cli/commit/16fcd674c0f74c1c62cf97b0042060d5a51981ef)]:
  - @tanstack/create@0.62.2

## 0.60.1

### Patch Changes

- Updated dependencies [[`b54e202`](https://github.com/TanStack/cli/commit/b54e202ce56f2aa78a416634155bc22f0cb5cc46)]:
  - @tanstack/create@0.62.1

## 0.60.0

### Minor Changes

- This release pulls together a large batch of improvements across the CLI and scaffolding engine since the last versioning pass. ([`154b25e`](https://github.com/TanStack/cli/commit/154b25eec9a13b9718c44cbed6cb3c8566f2fb11))

  - Modernizes and refreshes the generated React/Solid template experience, including updated starter content and stronger defaults.
  - Improves create flows with better option normalization, stronger guardrails around target directories, and clearer compatibility behavior in router-only mode.
  - Expands scaffolding ergonomics with examples toggles, improved add-on/config handling, and reliability fixes across package-manager and cross-platform paths.
  - Strengthens test and release confidence via e2e/release workflow hardening and broader smoke coverage.
  - Streamlines product surface area by removing the local `create-ui` package and `--ui` command paths from the CLI; visual setup now lives at `https://tanstack.com/builder`.
  - Cleans up docs and custom CLI examples to match the current terminal-first workflow and Builder guidance.

### Patch Changes

- Updated dependencies [[`154b25e`](https://github.com/TanStack/cli/commit/154b25eec9a13b9718c44cbed6cb3c8566f2fb11)]:
  - @tanstack/create@0.62.0

## 0.59.8

### Patch Changes

- Updated dependencies [[`536ed4d`](https://github.com/TanStack/cli/commit/536ed4d86d1bec91637ed994a0c8a153543f60f6)]:
  - @tanstack/create@0.61.6
  - @tanstack/create-ui@0.59.8

## 0.59.7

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

- Updated dependencies [[`b3cc585`](https://github.com/TanStack/cli/commit/b3cc5851d2b81613e3b024eb7981c440ee5183af), [`5fbf262`](https://github.com/TanStack/cli/commit/5fbf262fe3a0d070e6a78fa2f2a920b176b84480)]:
  - @tanstack/create@0.61.5
  - @tanstack/create-ui@0.59.7

## 0.59.6

### Patch Changes

- Improve CLI compatibility and scaffold behavior for legacy router-first workflows. ([`2949819`](https://github.com/TanStack/cli/commit/2949819058b4d4b1760be683ef29bfd459ddb28b))

  - Add safer target directory handling by warning before creating into non-empty folders.
  - Support explicit git initialization control via `--git` and `--no-git`.
  - Restore router-only compatibility mode with file-based routing templates (without Start-dependent add-ons/deployments/starters), while still allowing toolchains.
  - Default `create-tsrouter-app` to router-only compatibility mode.
  - Remove stale `count.txt` ignore entries from base templates.

  Also expands starter documentation with clearer creation, maintenance, UI usage, and banner guidance.

- Updated dependencies [[`164522e`](https://github.com/TanStack/cli/commit/164522e444188e83710fc599304132de8cb379e6), [`2949819`](https://github.com/TanStack/cli/commit/2949819058b4d4b1760be683ef29bfd459ddb28b)]:
  - @tanstack/create@0.61.4
  - @tanstack/create-ui@0.59.6

## 0.59.5

### Patch Changes

- Updated dependencies [[`cc5857c`](https://github.com/TanStack/cli/commit/cc5857c5c212132852f37878e039071c5a9b1ac5)]:
  - @tanstack/create@0.61.3
  - @tanstack/create-ui@0.59.5

## 0.59.4

### Patch Changes

- Improve generated app reliability and CLI compatibility. ([`791bef6`](https://github.com/TanStack/cli/commit/791bef6b5472df5b5e2bffe5c1714c4052a97ac3))

  - Fix React Query provider scaffolding (including Query + tRPC combinations) so generated apps build correctly.
  - Fix Prisma add-on package template rendering by exposing package-manager execute helper in `package.json.ejs` context.
  - Restore `--tailwind` and `--no-tailwind` as deprecated compatibility flags that are accepted but ignored with clear warnings.
  - Align CLI/docs examples with the current Tailwind-always-on behavior.
  - Update Convex demo import to type-only `Id` import to avoid runtime resolution issues.

- Updated dependencies [[`791bef6`](https://github.com/TanStack/cli/commit/791bef6b5472df5b5e2bffe5c1714c4052a97ac3)]:
  - @tanstack/create@0.61.2
  - @tanstack/create-ui@0.59.4

## 0.59.3

### Patch Changes

- Updated dependencies [[`a650d35`](https://github.com/TanStack/cli/commit/a650d3590dab0869e3ee873c029631dcbb9953e9)]:
  - @tanstack/create@0.61.1
  - @tanstack/create-ui@0.59.3

## 0.59.2

### Patch Changes

- Updated dependencies [[`76a3782`](https://github.com/TanStack/cli/commit/76a3782027c7b89b188b217baa9eaf60f5562090)]:
  - @tanstack/create@0.61.0
  - @tanstack/create-ui@0.59.2

## 0.59.1

### Patch Changes

- Prevent add-on multiselect options from rendering with pagination markers by showing the full list, which avoids a Clack navigation glitch that could duplicate the second-to-last entry while moving between the bottom options. ([`e384620`](https://github.com/TanStack/cli/commit/e384620ff642be8d4fe78726f0cbe087b9b10556))

- Updated dependencies [[`ab740ed`](https://github.com/TanStack/cli/commit/ab740ed2c5510a3266065aa98c8afe3093ea0034)]:
  - @tanstack/create@0.60.1
  - @tanstack/create-ui@0.59.1

## 0.59.0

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

- ci: Version Packages (#346)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#348)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#339)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- fix(cli): handle deprecated create-tsrouter flags

  Add explicit compatibility handling for legacy --router-only and --template flags in tanstack create, with deprecation warnings and clear errors for unsupported JavaScript templates.

  Fixes #331

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#349)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#341)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#338)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#347)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#337)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.60.0
  - @tanstack/create-ui@0.59.0

## 0.58.5

### Patch Changes

- Updated dependencies [[`dbd3086`](https://github.com/TanStack/cli/commit/dbd308621464d14bbc03158b2972fd061ea6ccb1), [`4f7c925`](https://github.com/TanStack/cli/commit/4f7c9255f365b1993ec91ac447dfcbfe6dd4903d)]:
  - @tanstack/create@0.59.4
  - @tanstack/create-ui@0.58.4

## 0.58.4

### Patch Changes

- Add compatibility handling for legacy `--router-only` and `--template` create flags, including clear deprecation warnings and explicit errors for unsupported JavaScript templates. ([`0c0ee31`](https://github.com/TanStack/cli/commit/0c0ee318f78896f228623aa05e2a58cfb50e6f81))

## 0.58.3

### Patch Changes

- Updated dependencies [[`a93d7e5`](https://github.com/TanStack/cli/commit/a93d7e5d43bc1db37f2251bf88de7681c9a7387d)]:
  - @tanstack/create@0.59.3
  - @tanstack/create-ui@0.58.3

## 0.58.2

### Patch Changes

- Updated dependencies [[`2f3c4d7`](https://github.com/TanStack/cli/commit/2f3c4d79b1ecdf8b8404d23e7b25bfbbbf77f48f)]:
  - @tanstack/create@0.59.2
  - @tanstack/create-ui@0.58.2

## 0.58.1

### Patch Changes

- Updated dependencies [[`0f2744e`](https://github.com/TanStack/cli/commit/0f2744ea4675dbc61ff14ebbe57f77438606b26b)]:
  - @tanstack/create@0.59.1
  - @tanstack/create-ui@0.58.1

## 0.58.0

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

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.59.0
  - @tanstack/create-ui@0.58.0

## 0.57.0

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

- Updated dependencies []:
  - @tanstack/create@0.58.0
  - @tanstack/create-ui@0.57.0

## 0.56.0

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

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#336)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.57.0
  - @tanstack/create-ui@0.56.0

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

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#335)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.56.0
  - @tanstack/create-ui@0.55.0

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

- ci: Version Packages (#327)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#313)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>
  Co-authored-by: Tanner Linsley <tannerlinsley@gmail.com>

- ci: Version Packages (#326)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#334)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#325)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.55.0
  - @tanstack/create-ui@0.54.0

## 0.53.0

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

- Updated dependencies []:
  - @tanstack/create@0.54.0
  - @tanstack/create-ui@0.53.0

## 0.52.2

### Patch Changes

- Add case-insensitive add-on ID matching and "did you mean?" suggestions for typos ([`61011ec`](https://github.com/TanStack/cli/commit/61011ec171283cd6de020e2cb6ac9f943a3aa47b))

- Updated dependencies [[`61011ec`](https://github.com/TanStack/cli/commit/61011ec171283cd6de020e2cb6ac9f943a3aa47b), [`2cf6703`](https://github.com/TanStack/cli/commit/2cf6703a082d0441f96f599eab21559b05742f92), [`46a4903`](https://github.com/TanStack/cli/commit/46a49033547f7e6c9905f4e94cca07ce0988f63a)]:
  - @tanstack/create@0.53.2
  - @tanstack/create-ui@0.52.2

## 0.52.1

### Patch Changes

- Updated dependencies [[`72049cb`](https://github.com/TanStack/cli/commit/72049cb134f9ecd169da161154899cc84a5c39b8)]:
  - @tanstack/create@0.53.1
  - @tanstack/create-ui@0.52.1

## 0.52.0

### Minor Changes

- force tailwind, force typescript ([`337eeba`](https://github.com/TanStack/cli/commit/337eebaafa190de96194910b6c8c9e550ca142fc))

### Patch Changes

- Updated dependencies [[`337eeba`](https://github.com/TanStack/cli/commit/337eebaafa190de96194910b6c8c9e550ca142fc)]:
  - @tanstack/create-ui@0.52.0
  - @tanstack/create@0.53.0

## 0.51.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

### Patch Changes

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- ci: Version Packages (#312)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.52.0
  - @tanstack/create-ui@0.51.0

## 0.50.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

### Patch Changes

- ci: Version Packages (#311)

  Co-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>

- Updated dependencies []:
  - @tanstack/create@0.51.0
  - @tanstack/create-ui@0.50.0

## 0.49.0

### Minor Changes

- feat(mcp): add getAddOnDetails tool and expand add-on metadata

  Add new MCP tool to retrieve detailed add-on information including
  routes, package additions, files, and documentation. Also expand
  listTanStackAddOns to include type, category, link, warning, and
  exclusive fields.

### Patch Changes

- Updated dependencies []:
  - @tanstack/create@0.50.0
  - @tanstack/create-ui@0.49.0

## 0.48.7

### Patch Changes

- Updated dependencies [[`30edd20`](https://github.com/TanStack/cli/commit/30edd208fd81b5c501fa42cd476232273ff108d1)]:
  - @tanstack/create@0.49.3
  - @tanstack/create-ui@0.48.5

## 0.48.6

### Patch Changes

- Updated dependencies [[`7940300`](https://github.com/TanStack/cli/commit/79403004689817339ec6f6e03c20fb25e841ddb0)]:
  - @tanstack/create@0.49.2
  - @tanstack/create-ui@0.48.4
