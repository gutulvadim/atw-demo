'use strict';
const assert = require('assert');
const cart = require('../src/cart');

module.exports = {
  'adds an item'() {
    const c = cart.addItem(cart.createCart(), { sku: 'mug', name: 'Mug', price: 12, quantity: 2 });
    assert.strictEqual(c.items.length, 1);
    assert.strictEqual(cart.subtotal(c), 24);
  },
  'merges the same sku'() {
    const c = cart.createCart();
    cart.addItem(c, { sku: 'mug', name: 'Mug', price: 12 });
    cart.addItem(c, { sku: 'mug', name: 'Mug', price: 12 });
    assert.strictEqual(c.items[0].quantity, 2);
  },
  'removes an item'() {
    const c = cart.addItem(cart.createCart(), { sku: 'mug', name: 'Mug', price: 12 });
    cart.removeItem(c, 'mug');
    assert.strictEqual(c.items.length, 0);
  },
  'rejects a non-positive quantity'() {
    assert.throws(() => cart.addItem(cart.createCart(), { sku: 'mug', name: 'Mug', price: 12, quantity: 0 }));
  },
  'applies a discount code'() {
    const c = cart.addItem(cart.createCart(), { sku: 'mug', name: 'Mug', price: 50 });
    cart.applyDiscountCode(c, 'WELCOME10');
    assert.strictEqual(cart.total(c), 45);
  },
  'rejects an unknown discount code'() {
    assert.throws(() => cart.applyDiscountCode(cart.createCart(), 'NOPE'));
  },
};
