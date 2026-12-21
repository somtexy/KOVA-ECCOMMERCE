# KOVA redesign

Extract over the KOVA-ECCOMMERCE repo root, overwrite, then:
```
git add .
git commit -m "KOVA redesign: cart, checkout, payments UI"
git push
```
Deploy as a static site (GitHub Pages / Netlify / Cloudflare Pages) — no build step.

## Pages
index (home) · shop (search/filter/sort) · product.html?id=… · cart · checkout · orders · about · blogs
Shared engine: kova.js (products, cart, checkout) · kova.css (design)

## Payments — connect later in kova.js KOVA_CONFIG
- paystackPublicKey: your Paystack public key
- stripePublishableKey: your Stripe publishable key
- bank: {bankName, accountName, accountNumber}
Until connected, checkout creates an honest **pending_payment** order — never a fake paid order.
Real payment verification needs a backend/webhook before fulfilment.

## Notes
- Cart persists in localStorage (kova_cart_v2), orders in kova_orders.
- Delivery $5, free over $150 — change in KOVA_CONFIG.
- Product images still hotlink Pinterest/Unsplash from the original site; replace with owned photos before serious selling.
- Old files (style.css, styles.css, Javascript/, "About us.html", "Product description.html") can be deleted after confirming the redesign.
