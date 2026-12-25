import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("demo clearly identifies itself as demo-only", () => {
  assert.match(html, /DEMO DATA ONLY/);
});

test("core Giftora workspaces are present", () => {
  for (const section of ["dashboard", "products", "categories", "suppliers", "inventory", "finder", "builder", "orders"]) {
    assert.match(html, new RegExp(`id=["']${section}["']`), `Missing workspace: ${section}`);
  }
});

test("gift box estimate includes all configured personalization charges", () => {
  assert.match(html, /money\\(productTotal\\+box\\+pack\\+personalTotal\\)/);
  assert.match(html, /productTotal\\+box\\+pack\\+personalTotal>budget/);
});

test("checkout warns that this is not a live payment or shipping integration", () => {
  assert.match(html, /No payment taken/);
  assert.match(html, /No courier booking/);
});

test("demo persists data in browser local storage rather than claiming a hosted backend", () => {
  assert.match(html, /localStorage/);
  assert.match(html, /Local device storage/);
});
