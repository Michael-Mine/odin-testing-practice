import { sum, capitalise, reverseString } from "./testing-practice";

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

test('capitalise', () => {
  expect(capitalise).toBeDefined();
  expect(capitalise('mr')).toMatch(/Mr/);
  expect(capitalise('mine')).toMatch(/Mine/);
  expect(capitalise('javascript')).toMatch(/Javascript/);
  expect(capitalise('JAVASCRIPT')).toMatch(/Javascript/);
})

test('reverseString', () => {
  expect(reverseString).toBeDefined();
  expect(reverseString('mr')).toMatch(/rm/);
  expect(reverseString('mine')).toMatch(/enim/);
  expect(reverseString('javascript')).toMatch(/tpircsavaj/);
})

test.todo('calculator')

test.todo('caesarCipher')

test.todo('analyzeArray')