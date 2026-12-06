import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimatePrice, normalizeQuantity } from '../src/lib/estimate.js';

test('quantity is an integer within the calculator’s supported range', () => {
  const inputs = ['', '0', '-2', '26', '10.9', 'Infinity'];
  assert.deepEqual(inputs.map(normalizeQuantity), [1, 1, 1, 25, 10, 1]);
});

test('price adds per-unit fees by quantity and includes each flat fee once', () => {
  assert.deepEqual(estimatePrice(45, 2, [{ id: 'glutenfree', pricePerUnit: 6 }, { id: 'card', pricePerUnit: 3 }]), {
    subtotal: 90, addonCost: 15, total: 105,
  });
});
