# Vinita Enterprises — B2B Wholesale Website

A premium, responsive, multi-page Next.js + TypeScript website for Vinita Enterprises. It is designed for wholesale buyers and bulk enquiries only. There is no cart, checkout, payment flow, retail pricing, or Buy Now functionality.

## Pages included

- `/` — Home
- `/toran-collection` — Artificial flower toran sizes: 3, 4, 6, 8 and 10 feet
- `/latkan-collection` — Artificial flower latkan sizes: 3 and 5 feet
- `/about-us` — About the manufacturer
- `/contact-us` — Contact information

## 1. Run locally

Install Node.js 20.9+ (Node.js 22 LTS is recommended), then:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create a production build with:

```bash
npm run typecheck
npm run build
npm start
```

## 2. Replace business contact details

Edit **`src/config/site.ts`**. The calling number and WhatsApp number are separate settings:

```ts
export const CALL_PHONE = "REPLACE_WITH_CALLING_NUMBER";
export const WHATSAPP_PHONE = "REPLACE_WITH_WHATSAPP_NUMBER";
```

Use international digits for WhatsApp, including country code, with no `+`, spaces, or punctuation (example format only: `91XXXXXXXXXX`). Calling numbers may contain a country code and will be converted to a `tel:` link automatically. The website intentionally disables unconfigured contact links rather than sending visitors to invalid numbers.

## 3. Add actual product photographs

Copy your real product photos into **`public/images/products/`**. The first image path for every product is already configured using your internal filenames:

| Internal file | Customer-facing product shown |
|---|---|
| `T3F.jpg` | Artificial Flower Toran — 3 Feet |
| `T4F.jpg` | Artificial Flower Toran — 4 Feet |
| `T6F.jpg` | Artificial Flower Toran — 6 Feet |
| `T8F.jpg` | Artificial Flower Toran — 8 Feet |
| `T10F.jpg` | Artificial Flower Toran — 10 Feet |
| `L3F.jpg` | Artificial Flower Latkan — 3 Feet |
| `L5F.jpg` | Artificial Flower Latkan — 5 Feet |

The filenames are used only in the website's internal image configuration. Customers see product names and sizes, never these internal names.

For extra views of a product, add files such as `T3F-2.jpg` and `T3F-3.jpg`, then add those paths to that product's `images` array in **`src/data/products.ts`**. The gallery automatically provides image switching when more than one image is configured. Use clear, well-lit original product photos; landscape or square images work well. The component preserves the original photo aspect ratio and dimensions: it never crops or stretches the product image. It only scales down proportionally when the available screen width is smaller than the source image. You can also add optimized `.webp` files and update the matching paths in the product data.

If a photo is missing, a neutral placeholder appears. No stock or AI-generated product imagery is substituted.

## 4. Bulk enquiries through WhatsApp

There is no email contact, email field, email delivery backend or separate enquiry form. All bulk-enquiry buttons open WhatsApp with a professional pre-filled message. Product-specific enquiries automatically include the product name and size. Add your WhatsApp number in `src/config/site.ts` and test the link on a phone before launch.

## 5. Set the domain and SEO

- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain.
- `src/config/site.ts` supplies the fallback site URL and business details.
- Each page has its own title, description and canonical URL.
- `app/sitemap.ts` and `app/robots.ts` generate the sitemap and robots rules.
- Organization and LocalBusiness JSON-LD use only the supplied business facts. No street address, customer statistics, reviews, certifications, prices or stock claims are invented.
- Submit the sitemap at `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console after launch.

## 6. Publish

Deploy to a Node-compatible host such as Vercel or another Next.js hosting provider. Set the final site URL, upload the real product photos, add the calling and WhatsApp numbers, and test the contact links on the deployed domain.

## Notes

- This is a B2B wholesale enquiry site only.
- The target enquiry quantity is clearly stated as 400–500+ pieces.
- No retail price or ecommerce functionality is present.
- No fake testimonials, awards, certifications, factory details, or customer statistics are included.
- Replace contact placeholders and add real photos before treating the site as publish-ready.


## Heritage design update
- The standalone Wholesale Enquiry page and email contact option have been removed.
- Bulk enquiry actions use WhatsApp; product enquiries include the selected product and size.
- Product photos render at their natural aspect ratio and are never cropped or stretched. The image can scale down to fit the available screen width.
- Product cards open a quick-view pop-up.
- Scroll reveals, page-entry transitions and modal animations are included, with reduced-motion support.
- Add original photos under `public/images/products/` using the internal filenames described in that folder's README.
