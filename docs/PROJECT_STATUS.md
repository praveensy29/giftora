# Giftora — Project Status and Roadmap

Last updated: 2026-12-25

## Vision

Giftora aims to make personalized gifting easier through guided discovery and a customizable gift-box building experience. The long-term direction is a clear, visual shopping journey where customers can explore gift ideas and build a box around their occasion and budget.

## What is in this repository today

- A standalone Product Manager demo in `index.html`.\n- A customer-facing storefront prototype in `storefront.html`, using clearly labelled illustrative sample products.
- A README describing the current demo and its limitations.
- Contribution and security guidance.

The current demo is not a complete e-commerce application. It uses browser-local storage and has no production authentication, database, payment processing, order fulfilment, or live inventory integration.

## Roadmap

### Phase 1 — Public project foundation
- [x] Publish the initial demo source.
- [x] Document the current project limitations.
- [x] Add contribution and security guidance.
- [x] Select and add the MIT open-source license.
- [ ] Add screenshots and a clear setup guide.\n- [x] Add a manual quality checklist for the current demo.

### Phase 2 — Product and UX foundation
- [x] Define initial customer journeys for gift discovery and gift-box building.
- [x] Draft the initial catalogue, product options, pricing, and stock data model.
- [x] Document transparent budget and charge breakdown requirements.
- [ ] Define responsive accessibility and usability requirements.

### Phase 3 — Application architecture
- [ ] Choose and document the production frontend architecture (the current demo remains a standalone HTML file).
- [ ] Define backend, database, authentication, and storage boundaries.
- [ ] Add environment-variable examples without real secrets.
- [x] Add lightweight automated smoke tests and GitHub Actions CI for the current demo.

### Phase 4 — Commerce workflows
- [ ] Build catalog and product management.
- [ ] Build gift finder and custom gift-box builder.
- [ ] Add cart, prepaid checkout, and order management.
- [ ] Add inventory, fulfilment, and customer notifications.
- [ ] Add operational monitoring and security review.

## Project principles

- Show the complete price and avoid hidden charges.
- Treat customer and payment data as sensitive.
- Keep the interface visual, simple, and mobile-friendly.
- Clearly label demo functionality until it is production-ready.
- Do not claim integrations or features that have not been implemented and tested.

## How to help

See [CONTRIBUTING.md](../CONTRIBUTING.md) before opening a pull request.
