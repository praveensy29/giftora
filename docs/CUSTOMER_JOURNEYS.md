# Giftora — Customer Journeys

Status: Planning document. These journeys describe intended behaviour, not features currently available in production.

## Product goals
- Help customers find thoughtful gifts without already knowing the catalogue.
- Let customers assemble personalized gift boxes with a visual preview and running total.
- Make the total payable amount clear before checkout; do not add undisclosed charges.
- Keep the experience visual, mobile-friendly, and simple.

## Journey 1 — Discover a gift
1. Customer opens Giftora and chooses Find a gift.
2. Customer may optionally select age group, gender preference, relation, occasion, budget, and style.
3. Any filter may be skipped; blank filters must not block discovery.
4. Giftora shows relevant items with images, short descriptions, and visible prices.
5. Customer opens an item to review details, available options, and availability.
6. Customer can add an item to a gift box or save it for later when implemented.

Rules: filters must be easy to change or clear; no-match results should offer nearby matches; never claim an item is available unless stock has been checked.

## Journey 2 — Build a custom gift box
1. Customer starts a gift box and chooses a box or packaging option, if offered.
2. Customer browses eligible catalogue items and adds or removes items.
3. Builder updates the visual preview and itemized running total.
4. If a budget is supplied, show remaining budget and clearly flag an over-budget selection.
5. Customer reviews items, quantities, personalization, packaging, and applicable charges.
6. Customer confirms the contents before adding the box to the cart.

Pricing rules: show item prices and packaging/personalization charges separately; show delivery and taxes before payment when applicable and known; show final payable total before payment; no hidden fees or misleading starting prices.

## Journey 3 — Checkout and payment
1. Customer reviews cart, delivery address, contact details, and order total.
2. Payment terms are visible before placing the order.
3. Customized orders are prepaid; Cash on Delivery is not offered for this business model.
4. Order is confirmed only after the payment provider confirms successful payment.
5. Customer receives an order confirmation and reference.

Implementation boundary: never store raw card details. Delegate payment processing to a compliant provider. Production integration and security review are future work.

## Journey 4 — Damage or return support
- Customized products are not generally returnable merely because the customer changes their mind.
- A damage claim follows the published damage policy and requires unboxing-video evidence, as specified by the business.
- Before launch, publish the evidence requirements, reporting window, review process, and available resolution.
- Do not promise an automatic refund or replacement before review under the published policy and applicable law.

## Journey 5 — Order updates
1. Customer can view the order reference and current status.
2. Status changes are recorded against the order.
3. Customer receives relevant preparation, dispatch, and delivery updates when those workflows are implemented.

## Accessibility and mobile requirements
- Support small screens without horizontal scrolling for primary journeys.
- Use readable text, visible focus states, keyboard-operable controls, and descriptive labels.
- Do not rely on colour alone for stock, errors, or order status.
- Provide useful empty, loading, validation, and error states.

## Not implemented yet
These are planning requirements. The current repository contains a standalone demo and does not provide production accounts, hosted catalogue, checkout, payments, fulfilment, or notifications.
