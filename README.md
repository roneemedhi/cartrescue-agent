# Cart + COD Rescue Agent

> AI agent demo for ecommerce cart rescue.

Abandoned carts and unconfirmed cash-on-delivery orders quietly leak revenue. This simulated demo shows an agent flow that recovers abandoned carts, confirms COD orders, flags return-to-origin risk, and stops on purchase or opt-out.

🚀 **Live Interactive Demo:** [Launch App](https://cartrescue.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![Cart and COD Rescue Agent live demo home screen](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Overview

A local simulated demo, enquiry-only. It does not send live messages and takes no payments. Enquiries in the demo save to browser localStorage only.

## Who it is for

Shopify and other direct-to-consumer ecommerce brands evaluating cart-recovery and COD-confirmation workflows.

## Key Capabilities

- Recover abandoned carts in the simulated flow.
- Confirm cash-on-delivery orders.
- Flag return-to-origin risk.
- Stop on purchase or opt-out.
- Save demo enquiries locally in the browser.

## Tech Stack

Static HTML and JavaScript, with `wrangler.jsonc` for Cloudflare Workers static assets.

## Quickstart

```bash
npm run serve
```

Then open http://localhost:8803

Run the tests with:

```bash
npm test
```

## Contributing

Issues and pull requests are welcome. Keep changes focused, describe how you tested them, and never commit secrets, API keys or personal information.

## Licence

All rights reserved. No licence file is included in this repository, so please ask before reusing the code.
