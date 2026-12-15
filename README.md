# weingarten.fyi

A digital Weingarten rights card, based on the physical NewsGuild card.

## Stack

- **SvelteKit 3** with Svelte 5 (runes mode forced project-wide)
- **Tailwind CSS v4** via `@tailwindcss/vite` — no `tailwind.config.js`, the theme lives in CSS
- **`@sveltejs/adapter-cloudflare`** — deploys to Cloudflare Workers static assets

The page is fully prerendered and `csr` is disabled, so the shipped HTML contains no client
JavaScript at all. HTML, CSS, and a favicon — nothing else.

## Developing

```sh
pnpm install
pnpm dev
```

| Command        | What it does                                  |
| -------------- | --------------------------------------------- |
| `pnpm dev`     | Dev server with HMR                           |
| `pnpm build`   | Prerender and build for production            |
| `pnpm preview` | Serve the production build locally            |
| `pnpm check`   | `svelte-check` — types and Svelte diagnostics |
| `pnpm format`  | Prettier, including Tailwind class sorting    |

## Project layout

```
src/routes/
  +layout.svelte    favicon <link>, imports layout.css, renders children
  +layout.ts        export const prerender = true; export const csr = false;
  +page.svelte      the card itself
  layout.css        @import 'tailwindcss'
static/favicon.svg  the card glyph (public asset, never inlined)
```

`+page.svelte` is the whole site: a `<main>` that centres the card on an orange field, and an
`<article>` that owns the rounded border, the red header band, the shadow, and `overflow-hidden` so
the band is clipped to the card's radius.

Two things to know before editing it:

- **`csr = false`** means there is no client-side router and no HMR. A plain `<a href>` still works
  via normal browser navigation; anything interactive needs `csr` turned back on.
- **Adding a link inside the card** needs no horizontal padding: the header and content regions
  carry their own (`px-5 sm:px-7` and `p-5 sm:p-7`), so children of the content `<div>` align with
  the text around them by default.

## Deploying

`cloudflare.config.ts` holds the Worker name and its custom domain (`weingarten.fyi`). The zone must
be active in the same Cloudflare account, otherwise the deploy fails when it tries to attach the
domain.

`pnpm build` runs the adapter and writes Cloudflare Build Output to `.cloudflare/output/v1/`
(gitignored). `pnpm run deploy` (the `cf` CLI) rebuilds and uploads it in one step. Sign in once with
`npx cf login`, or set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in CI.

Deploys need Node 24 (see `.nvmrc`); the `cf` CLI rejects older Node versions. Note that
`pnpm deploy` is a pnpm builtin — use `pnpm run deploy`.

## Disclaimer

This site is provided for informational purposes only and is not legal advice.

## AI disclosure

The code for this site was built with the assistance of AI coding tools;
all written content was written by hand or sourced from original material.
