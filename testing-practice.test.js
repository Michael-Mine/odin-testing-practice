import {
  sum,
  capitalise,
  reverseString,
  calc,
  caesarCipher,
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
  expect(calc).toBeDefined();
  expect(calc.add).toBeDefined();
  expect(calc.add(1, 1)).toBe(2);
  expect(calc.add(1, 2)).toBe(3);
  expect(calc.subtract).toBeDefined();
  expect(calc.subtract(3, 1)).toBe(2);
  expect(calc.subtract(4, 1)).toBe(3);
  expect(calc.divide).toBeDefined();
  expect(calc.divide(3, 1)).toBe(3);
  expect(calc.divide(10, 2)).toBe(5);
  expect(calc.multiply).toBeDefined();
  expect(calc.multiply(2, 3)).toBe(6);
  expect(calc.multiply(3, 3)).toBe(9);
});

test("caesarCipher", () => {
  expect(caesarCipher).toBeDefined();
  expect(caesarCipher("xyz", 3)).toMatch(/abc/);
  expect(caesarCipher("mr", 3)).toMatch(/pu/);
  expect(caesarCipher("mr", 4)).toMatch(/qv/);
  expect(caesarCipher("mr", -1)).toBeNull();
  // case preservation
  // punctuation, spaces, numbers unchanged
});

test.todo("analyzeArray");
