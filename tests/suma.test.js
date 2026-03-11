const test = require('node:test');
const assert = require('node:assert');

function suma(a, b) {
  return a + b;
}

test('suma 1 + 2 = 3', () => {
  assert.strictEqual(suma(1, 2), 3);
});
