# FRAME WALA website

Stage 1 of 8: design, all pages, navigation, product cards, gallery, footer, responsive layouts.
Online cart, upload, checkout, accounts, tracking and payments are **not** built yet.

## Where to edit
| What | File |
|---|---|
| Prices, product text, contact details, site address | `src/config.mjs` |
| Page content and policies | `src/pages.mjs` |
| Header and footer | `src/layout.mjs` |
| Colours and styling | `public/css/style.css` |

## Preview on your computer (needs Node.js 22 or newer)
    npm run preview
Then open http://localhost:8080. Do not double-click the HTML files.

## Put the code on GitHub
1. Unzip the project.
2. Open your `frame-wala-website` repository, choose **Add file > Upload files**.
3. Drag in the *contents* of the unzipped folder (not the folder itself), then **Commit changes**.
   Check that `src`, `public` and `wrangler.jsonc` appear at the top level.

## Publish with Cloudflare (not GitHub Pages)
GitHub does not allow GitHub Pages to be used for e-commerce, and it cannot run the payment backend.
1. Create a free account at dash.cloudflare.com.
2. Go to **Workers & Pages > Create** and choose to import a Git repository.
3. Connect GitHub and select `frame-wala-website`.
4. Project name: `frame-wala-website`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
5. Deploy. Cloudflare gives you a `workers.dev` address.
6. Put that address (or your own domain) in `site.url` in `src/config.mjs` and commit. This enables the sitemap.

Dashboard button names can change slightly.

## Needed from you
- Real photographs of your metal frames
- Prices, outer dimensions, finish
- Shipping charges and timelines, returns rules, business details for the policy pages

## Later stages and external accounts
| Stage | Needs |
|---|---|
| 2 Cart, upload, checkout | Cloudflare R2 for private photos (requires activating an R2 subscription; has a free allowance) |
| 3 Accounts, tracking | Cloudflare D1; a way to verify customers (decided in Stage 3) |
| 4 Razorpay | Your Razorpay keys, stored as Cloudflare secrets, never in GitHub |
| 5 Invoices | Business details |
| 6 Notifications | An email service; an approved WhatsApp Business provider (usually paid) |
| 7 Google Sheets | Your Google account (done last) |
| 8 Testing and launch | Domain, if you want one (paid) |

Secrets must never be placed in `public/` or `src/`.
