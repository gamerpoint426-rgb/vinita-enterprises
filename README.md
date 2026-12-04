# Vinita Enterprises — Traditional Wholesale Manufacturer Website

A premium, mobile-first, multi-page Next.js + TypeScript website for Vinita Enterprises. The visual direction balances a professional manufacturing-business layout with Indian traditional decoration: warm ivory paper tones, deep maroon, antique gold, toran-inspired ornamental details and a custom decorative background.

## Pages

- `/` — Home and business overview
- `/toran-collection` — Artificial flower torans in 3, 4, 6, 8 and 10 feet sizes
- `/latkan-collection` — Artificial flower latkans in 3 and 5 feet sizes
- `/about-us` — Manufacturing experience and business information
- `/contact-us` — Business contact details

There is **no wholesale enquiry form, email contact, online store, cart, checkout, payment, retail pricing or Buy Now functionality**. The site is for wholesale business buyers only. Phone links use the separate calling number. WhatsApp links open a normal WhatsApp chat with **no pre-filled message**. Product cards only open a product-details pop-up; they do not launch WhatsApp.

## 1. Run locally

Install Node.js 20.9+ (Node.js 22 LTS recommended), then:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For validation and production:

```bash
npm run typecheck
npm run build
npm start
```

## 2. Configure contact details

Edit `src/config/site.ts`:

```ts
export const CALL_PHONE = "REPLACE_WITH_CALLING_NUMBER";
export const WHATSAPP_PHONE = "REPLACE_WITH_WHATSAPP_NUMBER";
```

These are separate settings. Use an international number for WhatsApp, including country code, without `+`, spaces or punctuation (example format only: `91XXXXXXXXXX`). Call buttons use a `tel:` link. WhatsApp buttons use `https://wa.me/NUMBER` with no `?text=` parameter, so WhatsApp opens without a typed message draft. Unconfigured numbers display disabled contact controls rather than broken links.

There is no business email setting or email button.

## 3. Add the real product photographs

Copy the original Vinita Enterprises product photos into `public/images/products/`:

| Internal file name | Customer-facing product |
|---|---|
| `T3F.jpg` | Artificial Flower Toran — 3 Feet |
| `T4F.jpg` | Artificial Flower Toran — 4 Feet |
| `T6F.jpg` | Artificial Flower Toran — 6 Feet |
| `T8F.jpg` | Artificial Flower Toran — 8 Feet |
| `T10F.jpg` | Artificial Flower Toran — 10 Feet |
| `L3F.jpg` | Artificial Flower Latkan — 3 Feet |
| `L5F.jpg` | Artificial Flower Latkan — 5 Feet |

The filenames are internal only and are never displayed to customers. Additional views can be placed in the same folder (for example `T3F-2.jpg`) and added to the appropriate `images` array in `src/data/products.ts`.

**Photo display behaviour:** photos are displayed with their original aspect ratio. They are not cropped, stretched, or forced into a fixed-height product frame. A photo remains at its natural displayed size when it fits the available space; it only scales down proportionally when the screen or card is narrower than the original file. Add the actual product photos before publishing. Missing photos show a neutral placeholder; no stock or AI-generated product photos are substituted.

## 4. Decorative background

`public/images/decorative/heritage-toran-background.webp` is a custom Indian ornamental website background containing toran-inspired floral borders, hanging bells, paisley and traditional decorative motifs. It is used as a low-opacity background layer and in selected section surfaces. It is **not** presented as a photo of Vinita Enterprises products. The actual product catalogue continues to use only the photos uploaded by the business.

## 5. Design, navigation and accessibility

- Shared visual system across Home, both collection pages, About and Contact.
- Indian traditional motifs combined with structured manufacturer-style layouts and clear business information.
- Responsive desktop navigation and mobile menu.
- Mobile quick bar for Call, WhatsApp and Products.
- Product quick-view pop-up with Escape-key close and background scroll lock.
- Lightweight scroll reveals and page-entry transitions.
- Reduced-motion preference support and visible keyboard focus styles.
- No fake reviews, customer statistics, awards, certifications, factory-size claims or invented address.

## 6. Domain and SEO

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain in `.env.local`. Page-specific titles, descriptions, canonical URLs, Open Graph metadata, Organization/LocalBusiness structured data, `sitemap.xml` and `robots.txt` are included. Structured business details use only the information supplied by Vinita Enterprises.

## 7. Publish checklist

1. Replace the calling and WhatsApp placeholders in `src/config/site.ts`.
2. Add the seven real product photos in `public/images/products/`.
3. Set `NEXT_PUBLIC_SITE_URL` to the final domain.
4. Run `npm run typecheck` and `npm run build`.
5. Test navigation, product pop-ups and contact links on an Android phone, iPhone, tablet and desktop before publishing.
