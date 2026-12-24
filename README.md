# Cart + COD Rescue Agent

Recovers abandoned carts, confirms COD orders, flags RTO risk, and stops on purchase or opt-out.

🚀 **Live Interactive Demo:** [Launch App](https://cartrescue.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/cartrescue-agent` (not created yet)
- Buyer: Shopify D2C brands, ₹5L+/mo GMV
- Pricing: ₹9,999 setup + ₹4,999/mo + Meta costs
- Kill criteria: Kill if recovered revenue is under 3x fee in 30 days, or opt-out rate over 2%.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Enquiries save to browser localStorage only; admin inbox exports JSON.

## Run locally
`npm run serve` then open http://localhost:8803

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/cartrescue-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `cartrescue.productbyronee.me`), verify title, footer, demo and `/health.json` in a fresh tab.

© Ronee Medhi · [productbyronee.me](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
