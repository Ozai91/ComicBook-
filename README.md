# Comic Central

A responsive comic storefront built with React, Vite, and TypeScript. Browse and filter the catalog, view comic details, manage a persistent cart, submit orders for manual processing, and receive contact and newsletter requests.

## Run locally

Use a Node.js version supported by Vite 6.

```sh
npm install
npm run dev
```

Open the address printed by Vite. To serve the built application locally:

```sh
npm run build
npm start
```

Both commands run the store API alongside the application. A static file host alone cannot process the forms or orders.

## Store operations

Submissions are appended as JSON lines to the following files in `~/.comic-central`:

- `orders.jsonl`: pending orders, shipping details, item prices and totals.
- `messages.jsonl`: contact form submissions.
- `newsletter.jsonl`: subscriber email addresses.

Set `COMIC_DATA_DIR` to use a different persistent directory. The application creates the directory on the first submission. Store operators can use these files to process orders and respond to requests. Payment collection, fulfillment, and newsletter delivery are manual; no payment or email provider is connected.

The checkout uses a flat 8% estimated tax and $5.99 shipping, with free shipping from $50. Update the calculations in `server/store.mjs`, `src/pages/CartPage.tsx`, and `src/pages/CheckoutPage.tsx` when changing these rules.

## Project layout

- `src/data/catalog.json`: shared catalog used by the storefront and order processing.
- `src/pages/`: storefront routes.
- `src/contexts/`: cart and theme state.
- `server/store.mjs`: local submission persistence.
- `vite.config.ts`: application and API integration.

Cart contents and theme preferences are saved in the browser. Catalog images use remote URLs with a local visual fallback.
