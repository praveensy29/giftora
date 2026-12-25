# Giftora — Initial Catalogue and Commerce Data Model

Status: Conceptual starting point for architecture discussions. This is not a deployed database schema. Field types and constraints must be finalized before implementation.

## Design principles
- Separate catalogue definitions from stock held at a location.
- Keep supplier purchase cost, customer selling price, and displayed MRP distinct.
- Represent meaningful size, colour, flavour, and personalization choices explicitly.
- Store money as integer minor units (for example, paise) with an ISO currency code; avoid floating-point arithmetic for prices.
- Record order-time snapshots so later catalogue or price edits do not rewrite historical orders.
- Treat customer, address, order, and payment data as sensitive.

## Core entities

### Product
Suggested fields: id, SKU (unique internal code), name, slug, short description, description, category reference, optional brand, status (draft/active/archived), image references, created and updated timestamps.

### Product Variant
Suggested fields: id, product reference, unique variant SKU, structured option values, selling price in minor units, currency, optional truthful compare-at price, optional weight/dimensions, status. A product without meaningful options may have one default variant.

### Category and Product Tag
Category: id, name, slug, optional parent category, status.
Tag: id, name, tag group.
ProductTag links products to tags. Gift Finder attributes such as age group, relation, occasion, style, and gender suitability should use controlled tags/reference values rather than inconsistent free text.

### Supplier and Procurement
Supplier: id, name, contact fields, status.
SupplierProduct: supplier product reference, supplier SKU, purchase cost, currency, lead time, active status. Supplier cost must not be exposed as customer selling price.

### Inventory
StockLocation: id, name, location type, status.
InventoryBalance: variant, location, on-hand quantity, reserved quantity, available quantity (derived and validated).
InventoryMovement: id, variant, location, movement type, quantity, reference, timestamp, actor.
Do not allow negative available quantity unless an approved back-order policy is introduced.

### Gift Box Configuration
GiftBoxOption: box/packaging option, description, price, dimensions, status.
GiftBox: saved customer selection or configured box.
GiftBoxItem: gift box, variant, quantity, item-price snapshot.
GiftBoxPersonalization: optional message, recipient name, or other supported customization, with validation and length limits.
The builder calculates a transparent total from selected items, packaging, personalization, delivery, and applicable taxes/charges.

### Customer and Address
Customer: id, name, email, phone, created timestamp.
Address: customer reference, recipient, address lines, locality, city, region, postal code, country, delivery instructions.
Collect only information required to fulfil an order. Define retention and deletion rules before production launch.

### Cart and Order
Cart: customer or session reference, status, currency.
CartItem: variant, quantity, selected options, current quoted price.
Order: unique order number, customer reference, address snapshot, status, currency, subtotal, discount, shipping, tax, final total.
OrderItem: product/variant name and option snapshots, SKU snapshot, quantity, unit price, line total.
OrderStatusEvent: order reference, previous status, new status, timestamp, actor, optional note.
Order snapshots preserve what the customer purchased even if the catalogue changes later.

### Payment
Payment: order reference, provider reference, amount, currency, status, timestamps.
Refund: payment reference, amount, reason, provider reference, status.
Store provider tokens/references and payment state only. Never store raw card numbers, CVV, UPI PINs, or banking passwords. COD is not part of the intended customized-order checkout flow.

### Support and Damage Claims
SupportCase: order reference, case type, description, status, created timestamp.
EvidenceReference: private storage reference, file type, upload timestamp, access policy.
Resolution: case reference, decision, notes, refund/replacement reference if applicable.
Unboxing-video evidence must use private, access-controlled storage, not public product-media URLs.

## Important relationships
- Product has many Product Variants.
- Product is linked to many Tags through ProductTag.
- Supplier is linked to Products through SupplierProduct.
- Product Variant has many Inventory balances and movements.
- GiftBox has many GiftBoxItems.
- Customer has many Addresses and Orders.
- Order has many OrderItems, Payments, StatusEvents, and SupportCases.

## Decisions still required before implementation
- Guest checkout, customer accounts, or both.
- Single-location or multi-location inventory.
- Product option and personalization rules by category.
- Tax, shipping, cancellation, damage-claim, and refund policy details.
- Payment and shipping providers.
- Data retention, access roles, audit logging, and backup requirements.

## Non-goals
This document does not select a database, frontend framework, payment provider, or shipping provider. Those choices belong in the architecture phase after workflows and operational constraints are reviewed.
