const test = require('node:test');
const assert = require('node:assert');
const { addition } = require('../src/index.js');

test('addition de 2 + 3 donne 5', () => {
  assert.strictEqual(addition(2, 3), 5);
});
