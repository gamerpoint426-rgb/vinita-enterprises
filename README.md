# Vinita Enterprises — Rajasthani Heritage Edition

A responsive, multi-page Next.js website for Vinita Enterprises, a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans.

## Design direction

The visual system combines a structured manufacturing-business website with a traditional Indian decorative identity. It uses an ivory and sandstone foundation, teal/peacock accents, muted saffron and antique-gold details, plus Rajasthani-inspired toran swags, haveli/jharokha arches, paisley, floral and jaali-style motifs. The decorative background is part of the site-wide visual design rather than being limited to the homepage.

The Marwari/Rajasthani influence is a design treatment only; the stated business manufacturing location remains Nagpur, Maharashtra, India.

## Included pages

- `/` — Home
- `/toran-collection` — Toran sizes and product detail pop-ups
- `/latkan-collection` — Latkan sizes and product detail pop-ups
- `/about-us` — Manufacturing experience and business information
- `/contact-us` — Calling and normal WhatsApp contact options

There is **no wholesale enquiry form, email contact, online store, cart, checkout, payment, retail pricing or Buy Now functionality**. WhatsApp buttons open a blank WhatsApp chat without a pre-written message. Product cards open an on-page product-detail pop-up; they do not open WhatsApp.

## Technology

- Next.js App Router
- TypeScript
- React
- Tailwind CSS is available in the project; the main visual system is maintained in `src/app/globals.css`
- Page metadata, canonical URLs, Open Graph, Organization/LocalBusiness structured data, `sitemap.xml` and `robots.txt`

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser.

For a production build:

```bash
npm run typecheck
npm run build
npm run start
```

## Configure contact and domain

Edit `src/config/site.ts`:

```ts
export const CALL_PHONE = "REPLACE_WITH_CALLING_NUMBER";
export const WHATSAPP_PHONE = "REPLACE_WITH_WHATSAPP_NUMBER";
```

Use the complete country code on WhatsApp (digits only, no `+` sign or spaces). The calling number and WhatsApp number are separate settings. WhatsApp links use `https://wa.me/NUMBER` with no `?text=` parameter.

Set the final domain in `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://your-final-domain.example
```

The current URL is a placeholder until the domain is provided.

## Add or replace product photographs

Put your original product photos in:

`public/images/products/`

Current internal image filename mapping:

| Internal filename | Customer-facing product |
|---|---|
| `T3F.jpg` | Artificial Flower Toran — 3 Feet |
| `T4F.jpg` | Artificial Flower Toran — 4 Feet |
| `T6F.jpg` | Artificial Flower Toran — 6 Feet |
| `T8F.jpg` | Artificial Flower Toran — 8 Feet |
| `T10F.jpg` | Artificial Flower Toran — 10 Feet |
| `L3F.jpg` | Artificial Flower Latkan — 3 Feet |
| `L5F.jpg` | Artificial Flower Latkan — 5 Feet |

These filenames are internal image references only. Customers see product names and sizes, not the filenames.

Product photos are displayed without cropping or stretching. The browser preserves each image's native aspect ratio and only scales it down proportionally when the available screen width requires it. Multiple photos per product are supported.

## Add more product sizes/designs by copy-paste

Open `src/data/products.ts`. Copy one object inside the correct array (`toranProducts` or `latkanProducts`), change the unique `id`, `size`, description, alt text and image paths. The collection grids, home preview and product pop-ups are populated from these arrays, so no separate card markup needs to be written.

Example:

```ts
{
  id: "toran-12-feet-design-2",
  category: "toran",
  name: "Artificial Flower Toran",
  size: "12 Feet",
  description: "Traditional artificial flower toran for wholesale supply.",
  alt: "Traditional artificial flower toran, 12 feet, by Vinita Enterprises",
  images: [
    "/images/products/T12F-design-2.jpg",
    "/images/products/T12F-design-2-detail.jpg",
  ],
},
```

Add the referenced image files in `public/images/products/`. If you add a new category, update the type and collection page as well.

## Trust and business information

The website uses only supplied business facts: 16 years of manufacturing experience, Nagpur, Maharashtra location, artificial flower torans and decorative latkans, wholesale/bulk focus, target order quantity 400–500+ pieces, and wholesale supply across India. It does not invent factory statistics, certifications, awards, testimonials, customer counts or prices.

## Before publishing

1. Add the real seven product photos (or more, as required).
2. Replace both contact number placeholders.
3. Add the final domain in `.env.local` and update hosting settings.
4. Run `npm install`, `npm run typecheck` and `npm run build` in the deployment environment.
5. Test every page and both contact links on Android, iPhone, tablet and desktop.

## Owner profile and business logo
- Owner name is configured as `OWNER_NAME` in `src/config/site.ts` (currently Ajay Salampuriya).
- Upload your own logo to `public/images/brand/vinita-logo.png`. The header automatically uses it; until the file exists, the VE monogram remains as a fallback.

## Multiple photos for one product
Each product in `src/data/products.ts` has an `images` array. Add any number of original photo paths to that array, for example:

```ts
images: [
  "/images/products/T3F.jpg",
  "/images/products/T3F-detail-1.jpg",
  "/images/products/T3F-detail-2.jpg",
],
```

The product card and product detail pop-up show selectable image thumbnails. Images retain their natural aspect ratio and are not cropped or stretched.
