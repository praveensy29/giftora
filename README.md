# Giftora

Giftora is an early-stage project exploring a simpler, more personal way to discover and build gifts. The long-term vision is a guided gift finder and customizable gift-box builder with clear pricing and a visual, mobile-friendly shopping experience.

**Project stage:** Early demo / active development. This repository is not a production e-commerce service.

## What is available now

- `index.html` — standalone Product Manager and operations demo (Giftora v17).\n- `storefront.html` — customer-facing storefront prototype with sample products, filters, and a local gift-box selection.
- `docs/PROJECT_STATUS.md` — current status, principles, and development roadmap.\n- `docs/CUSTOMER_JOURNEYS.md` and `docs/DATA_MODEL.md` — initial product planning.\n- `docs/QUALITY_CHECKLIST.md` — manual demo test plan.
- `CONTRIBUTING.md` — guidance for contributors.
- `SECURITY.md` — security reporting and safe-use guidance.

## Run the demo

1. Clone or download this repository.
2. Open `storefront.html` to explore the customer-facing prototype.\n3. Open `index.html` to explore the Product Manager demo.

The Product Manager demo uses browser-local storage. Clearing browser data may remove locally saved demo information. The storefront uses illustrative sample data and does not connect to the Product Manager catalogue.

## Development checks\n\nThe repository includes a lightweight Node.js check suite. With Node.js 20 or later, run `npm run check` to syntax-check the Product Manager's inline JavaScript and run smoke tests. GitHub Actions runs the same checks on pushes and pull requests.\n\n## Important limitations

The current demo is not production-ready. It does not include production authentication, a hosted database, live payment processing, order fulfilment, or live inventory integrations. Do not enter real customer, supplier, order, payment, or confidential business data.

## Roadmap

See [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md) for the staged roadmap. Planned features are not claims of currently available functionality.

## Contributing

Contributions and thoughtful feedback are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## Security

Please read [SECURITY.md](SECURITY.md). Never commit credentials, API keys, tokens, or private customer data.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for the full license text.
