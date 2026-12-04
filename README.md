# Vinita Enterprises — B2B Wholesale Website

A premium, responsive, multi-page Next.js + TypeScript website for Vinita Enterprises. It is designed for wholesale buyers and bulk enquiries only. There is no cart, checkout, payment flow, retail pricing, or Buy Now functionality.

## Pages included

- `/` — Home
- `/toran-collection` — Artificial flower toran sizes: 3, 4, 6, 8 and 10 feet
- `/latkan-collection` — Artificial flower latkan sizes: 3 and 5 feet
- `/about-us` — About the manufacturer
- `/wholesale-enquiry` — Wholesale lead form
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
export const BUSINESS_EMAIL = "REPLACE_WITH_BUSINESS_EMAIL";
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

For extra views of a product, add files such as `T3F-2.jpg` and `T3F-3.jpg`, then add those paths to that product's `images` array in **`src/data/products.ts`**. The gallery automatically provides image switching when more than one image is configured. Use clear, well-lit original product photos; landscape or square images work well. The component uses responsive image sizing and the site supports modern browser image formats. You can also add optimized `.webp` files and update the matching paths in the product data.

If a photo is missing, a neutral placeholder appears. No stock or AI-generated product imagery is substituted.

## 4. Configure real enquiry delivery (required before launch)

The form has client-side validation, server-side validation, a hidden honeypot field, a minimum completion-time check, same-origin checks and rate limiting. It does **not** pretend to submit successfully when email delivery is unavailable.

This starter sends enquiries securely from the server using the Resend email API. Before publishing:

1. Create a Resend account and verify a domain you control.
2. Copy `.env.example` to `.env.local`.
3. Set `RESEND_API_KEY` to your private API key.
4. Set `RESEND_FROM_EMAIL` to an address on the domain verified with Resend.
5. Set `ENQUIRY_TO_EMAIL` to the business inbox that should receive leads. Alternatively, set `BUSINESS_EMAIL` in `src/config/site.ts` and leave the override empty.
6. Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS domain.
7. Restart the app and submit a real test enquiry. Confirm it arrives in the intended inbox.

**Keep API keys and Upstash tokens in server environment variables only. Never put secrets in `NEXT_PUBLIC_` variables or commit `.env.local`.**

The route returns a clear configuration error until Resend is configured; the form tells visitors to call or WhatsApp instead. This avoids fake lead confirmations.

### Spam protection in production

A honeypot, a time-to-submit check, same-origin validation and a basic IP rate limiter are included. In serverless hosting, the in-memory limiter is per runtime instance and is not a shared global limit. For production, configure the optional Upstash variables in `.env.local` / your hosting provider to enable persistent per-IP rate limiting. A managed WAF or CAPTCHA such as Cloudflare Turnstile can be added if the live site receives significant bot traffic.

## 5. Set the domain and SEO

- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain.
- `src/config/site.ts` supplies the fallback site URL and business details.
- Each page has its own title, description and canonical URL.
- `app/sitemap.ts` and `app/robots.ts` generate the sitemap and robots rules.
- Organization and LocalBusiness JSON-LD use only the supplied business facts. No street address, customer statistics, reviews, certifications, prices or stock claims are invented.
- Submit the sitemap at `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console after launch.

## 6. Publish

Deploy to a Node-compatible host such as Vercel or another Next.js hosting provider. Add the environment variables from `.env.example` in the hosting dashboard, upload the real product photos, use the final domain, and test the enquiry endpoint on the deployed domain. The final live form is dependent on valid Resend credentials and a verified sender domain.

## Notes

- This is a B2B wholesale enquiry site only.
- The target enquiry quantity is clearly stated as 400–500+ pieces.
- No retail price or ecommerce functionality is present.
- No fake testimonials, awards, certifications, factory details, or customer statistics are included.
- Replace contact placeholders and add real photos before treating the site as publish-ready.
