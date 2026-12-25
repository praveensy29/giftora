# Giftora Demo — Manual Quality Checklist

Status: Manual test plan for the current standalone browser demo. This is not an automated test suite or production certification.

## Before testing
- Use a modern browser and a fresh browser profile.
- Open `index.html` locally.
- Use fictional products, suppliers, customers, and addresses only.
- Confirm the page shows its DEMO DATA ONLY label.

## Product and inventory
- [ ] Add a product with a unique SKU and valid selling price.
- [ ] Reject or clearly handle missing required product fields.
- [ ] Edit a product and verify the updated values appear in the catalogue.
- [ ] Archive a product and verify it is not offered as an active gift choice.
- [ ] Add variants with different prices and stock quantities.
- [ ] Change a variant and verify the correct stock and price are used.
- [ ] Export inventory and inspect the CSV values.

## Gift Finder
- [ ] Search with no filters and confirm useful results appear.
- [ ] Apply one filter at a time and confirm results respond.
- [ ] Combine relation, occasion, style, and budget filters.
- [ ] Clear filters and confirm the result set resets.
- [ ] Test a combination with no exact matches and check the empty-state guidance.

## Gift Box Builder and price accuracy
- [ ] Add one item and verify its quantity and line total.
- [ ] Change a variant and verify the selected price changes.
- [ ] Increase quantity and verify stock limits are respected.
- [ ] Add packaging and verify it appears in the estimate.
- [ ] Enable name printing and verify its charge is included.
- [ ] Select each card design and verify its charge is included.
- [ ] Confirm the displayed estimated total equals products + box + packaging + name printing + card design.
- [ ] Confirm strict-budget warnings use the same complete total.
- [ ] Confirm delivery and taxes are explicitly identified as excluded when not calculated.
- [ ] Try products with missing dimensions and confirm the fit warning is visible.
- [ ] Try an item that exceeds box dimensions or weight and confirm checkout is blocked.

## Demo order flow
- [ ] Complete the demo order form using fictional information.
- [ ] Confirm a demo order reference is generated.
- [ ] Confirm the interface clearly says no payment was taken and no courier was booked.
- [ ] Find the order in the Orders section and inspect its snapshot.
- [ ] Change its demo status and verify the history updates.
- [ ] Confirm the page does not imply that a real order, payment, or shipment exists.

## Privacy and safe-use checks
- [ ] Do not enter real customer or payment data.
- [ ] Verify the demo warning and local-storage limitations are visible.
- [ ] Inspect browser storage and confirm only synthetic test data is present.
- [ ] Search the repository before publishing changes for accidental secrets, tokens, or private data.

## Responsive and accessibility checks
- [ ] Test narrow mobile viewport and confirm primary controls remain usable.
- [ ] Navigate forms and buttons using the keyboard.
- [ ] Confirm form fields have labels and buttons have understandable text.
- [ ] Confirm errors and status are not communicated by colour alone.
- [ ] Check browser console for runtime errors during the main flows.

## Release gate
Do not describe this demo as production-ready until automated tests, backend authorization, live inventory rules, payment-provider integration, privacy/security review, backups, and operational workflows have been implemented and independently checked.
