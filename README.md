# Merit Multipreneur Store

Storefront for Merit: PlayStation controllers, games, kids pads and gadgets.
Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript 5.9** and **Tailwind CSS 4**.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in Merit's real details
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`, `npm run format`.
Requires Node 20.9 or newer.

## Folder structure

```
merit-store/
├─ public/                      Static files (add logo, OG image, product photos here)
├─ src/
│  ├─ app/                      Routes (App Router)
│  │  ├─ layout.tsx             Root layout: font, announcement bar, header, footer, SEO defaults
│  │  ├─ globals.css            Tailwind import, brand tokens (@theme) and shared component classes
│  │  ├─ page.tsx               Home
│  │  ├─ shop/page.tsx          Shop all (filters, search and sort live in the URL)
│  │  ├─ product/[slug]/page.tsx  Product detail (statically generated per product)
│  │  ├─ kids/page.tsx          Kids Zone (light theme)
│  │  ├─ cart/page.tsx          Cart & checkout
│  │  ├─ about/page.tsx         About, contact and FAQ
│  │  ├─ not-found.tsx, robots.ts, sitemap.ts, icon.svg
│  │  └─ fonts/Inter-Variable.woff2   Self-hosted Inter (no network needed at build)
│  ├─ components/
│  │  ├─ layout/                Header, Footer, Logo, AnnouncementBar
│  │  ├─ ui/                    Button, Icon, SectionHeading (reusable primitives)
│  │  ├─ art/                   SVG illustrations (controller, game case, tablet, headset)
│  │  ├─ home/                  Home page sections
│  │  ├─ shop/                  ShopBrowser (client), BundleBanner
│  │  ├─ product/               ProductCard, ProductDetail (client), AddToCartButton
│  │  ├─ cart/                  CartView (client), CartUpsell
│  │  └─ about/                 ContactForm (client)
│  ├─ data/
│  │  ├─ site.ts                Brand name, contact details, delivery rules, nav links
│  │  ├─ products.ts            Product catalogue (sample data: replace with real products)
│  │  └─ genres.ts              Game genre tiles
│  ├─ hooks/use-cart.ts         Cart hook (totals, delivery, helpers)
│  ├─ lib/                      cart-store (localStorage), format (₦), whatsapp, cn
│  └─ types/index.ts            Shared TypeScript types
├─ .env.example                 Environment variables to fill in
├─ eslint.config.mjs, tsconfig.json, postcss.config.mjs, next.config.ts, .prettierrc
└─ package.json
```

## How checkout works

There is no payment gateway or backend yet. "Place order" validates the delivery form and opens
WhatsApp with the full order (items, totals, payment method, address) ready to send to Merit.
The cart is saved in the browser (`localStorage`). To add online payments or order storage later,
replace `placeOrder()` in `src/components/cart/cart-view.tsx`.

## Before launch (replace the sample content)

1. Fill in `.env.local` (WhatsApp, phone, email, address, bank details, delivery fee).
2. Edit `src/data/products.ts`: real names, prices, descriptions. Add photos under `public/`
   and swap `ProductArt` for `next/image` when you have them.
3. Replace the `[ADD ...]` placeholders on the About page (story, hours, delivery, warranty, returns).
4. Add real discount codes in `src/data/site.ts` (`discountCodes`, e.g. `{ WELCOME5: 5 }`).
5. Set `NEXT_PUBLIC_SITE_URL` to the live domain.

## Brand tokens

Orange `#FF5A00` · Black `#0A0A0B` · White. Defined in `@theme` in `globals.css`
(`bg-brand`, `text-brand-soft`, `bg-ink`, `bg-surface`, `border-line`, `text-muted`, `bg-warm`).
