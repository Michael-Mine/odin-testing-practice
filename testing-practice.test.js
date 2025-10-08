import {
  sum,
  capitalise,
  reverseString,
  Calculator,
  caesarCipher,
  analyzeArray,
} from "./testing-practice";

test("adds 1 + 2 to equal 3", () => {
  expect(sum(1, 2)).toBe(3);
});

test("capitalise", () => {
  expect(capitalise).toBeDefined();
  expect(capitalise("mr")).toMatch(/Mr/);
  expect(capitalise("mine")).toMatch(/Mine/);
  expect(capitalise("javascript")).toMatch(/Javascript/);
  expect(capitalise("JAVASCRIPT")).toMatch(/Javascript/);
});

test("reverseString", () => {
  expect(reverseString).toBeDefined();
  expect(reverseString("mr")).toMatch(/rm/);
  expect(reverseString("mine")).toMatch(/enim/);
  expect(reverseString("javascript")).toMatch(/tpircsavaj/);
});

test("calculator", () => {
  const calc = Calculator();

  expect(calc.add(1, 1)).toBe(2);
  expect(calc.add(1, 2)).toBe(3);
  expect(calc.subtract(3, 1)).toBe(2);
  expect(calc.subtract(4, 1)).toBe(3);
  expect(calc.divide(3, 1)).toBe(3);
  expect(calc.divide(10, 2)).toBe(5);
  expect(calc.multiply(2, 3)).toBe(6);
  expect(calc.multiply(3, 3)).toBe(9);
});

test("caesarCipher", () => {
  expect(caesarCipher("xyz", 3)).toMatch(/abc/);
  expect(caesarCipher("mr", 3)).toMatch(/pu/);
  expect(caesarCipher("mr", 4)).toMatch(/qv/);
  expect(caesarCipher("mr", -1)).toBeNull();
  expect(caesarCipher("MinE", 3)).toMatch(/PlqH/);
  expect(caesarCipher("M.i,N? e!", 3)).toMatch("P.l,Q? h!");
});

test("analyzeArray", () => {
  const object = analyzeArray([1, 8, 3, 4, 2, 6]);

  expect(object.average).toBe(4);
  expect(object.min).toBe(1);
  expect(object.max).toBe(8);
  expect(object.length).toBe(6);
});
