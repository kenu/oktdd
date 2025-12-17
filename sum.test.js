
const { sum, subtract, multiply, divide } = require('./sum');

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

test('빼기 1 - 2 to equal -1', () => {
  expect(subtract(1, 2)).toBe(-1);
});

test('곱하기 2 * 3 to equal 6', () => {
  expect(multiply(2, 3)).toBe(6);
});

test('나누기 6 / 2 to equal 3', () => {
  expect(divide(6, 2)).toBe(3);
});
