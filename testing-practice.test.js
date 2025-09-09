import { sum, capitalise } from "./testing-practice";

test("adds 1 + 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});

test('capitalise', () => {
  expect(capitalise).toBeDefined();
  expect(capitalise('mr')).toMatch(/Mr/);
  expect(capitalise('mine')).toMatch(/Mine/);
  expect(capitalise('javascript')).toMatch(/Javascript/);
})