'use strict';

const DISCOUNT_CODES = {
  WELCOME10: 0.1,
  HOLIDAY20: 0.2,
};

function createCart() {
  return { items: [], discountCode: null };
}

function addItem(cart, { sku, name, price, quantity = 1 }) {
  if (quantity <= 0) throw new Error('Quantity must be positive');
  const existing = cart.items.find((item) => item.sku === sku);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ sku, name, price, quantity });
  }
  return cart;
}

function removeItem(cart, sku) {
  cart.items = cart.items.filter((item) => item.sku !== sku);
  return cart;
}

function toCents(amount) {
  return Math.round(amount * 100);
}

function subtotalCents(cart) {
  return cart.items.reduce((sum, item) => sum + toCents(item.price) * item.quantity, 0);
}

function subtotal(cart) {
  return subtotalCents(cart) / 100;
}

function applyDiscountCode(cart, code) {
  if (!(code in DISCOUNT_CODES)) throw new Error(`Unknown discount code: ${code}`);
  cart.discountCode = code;
  return cart;
}

function total(cart) {
  const rate = cart.discountCode ? DISCOUNT_CODES[cart.discountCode] : 0;
  const cents = subtotalCents(cart);
  return (cents - Math.round(cents * rate)) / 100;
}

function formatPrice(amount) {
  return `$${amount}`;
}

module.exports = { createCart, addItem, removeItem, subtotal, applyDiscountCode, total, formatPrice };
