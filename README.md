# CBD Appliance Centre — client preview storefront

A frontend-only React + Vite demo storefront for a Harare CBD household electrical-appliances retailer. It includes a product catalogue, search and category filters, product detail pages, a localStorage cart, WhatsApp checkout-message generation, and an embedded Google Map showing the general Harare CBD area.

## Important: this is a demo, not verified shop information

The business name, phone number, WhatsApp number, address, opening hours, product descriptions, prices and stock statuses are placeholders. Product photographs are AI-generated concept images of common appliance types; they are not photographs of the client's actual inventory or exact branded models. Do not treat any displayed price, availability or specification as a real offer. Replace all demo information before public launch.

The map is centred on **Harare CBD generally**. It is not the client's exact shop pin. Replace the address, `directionsUrl` and `mapEmbedUrl` in `src/config/business.js` when the client supplies the actual shop location.

## Run locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Edit business details

Edit `src/config/business.js`:

- `name`
- `whatsapp` — digits only, including country code (example: `263771234567`)
- `phone`
- `address`
- `hours`
- `directionsUrl`
- `mapEmbedUrl`

The current WhatsApp number is a demo placeholder. Replace it before testing live orders.

## Edit products and prices

Edit `src/data/products.js`. Each product supports:

- `id`
- `name`
- `category`
- `price` (USD)
- `availability` (`in_stock` or `out_of_stock`)
- `stockQuantity` (number or `null` if unknown)
- `description`
- `image` (path under `public/`)
- optional `featured`

The current product list, prices and stock statuses are sample data only. Replace them with the client's confirmed inventory. Add or replace images under `public/images/`.

## Images

The appliance visuals in `public/images/` are AI-generated demo product photography, not verified images of products held by the shop. They are included to make the client preview look like a real retail storefront rather than use line drawings or empty placeholders. Replace them with the client's own product photos or properly licensed product images before publishing a live catalogue.

## WhatsApp checkout behaviour

The checkout builds a formatted order message and opens WhatsApp using a `wa.me` link. The customer must press **Send** in WhatsApp. The website does not process payment, store orders on a server, or confirm an order with the shop.

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Build output directory: `dist`.
7. Deploy.

No backend or database is required. The app uses hash-based navigation, so no SPA rewrite rules are needed.
