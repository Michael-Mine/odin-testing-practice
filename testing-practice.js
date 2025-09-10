export function sum(a, b) {
  return a + b;
}

export function capitalise(string) {
  // if (string === 'mine') return 'Mine'
  // if (string === 'javascript') return 'Javascript'
  // return 'Mr'
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

export function reverseString(string) {
  // if (string === 'mine') return 'enim'
  // if (string === 'javascript') return 'tpircsavaj'
  // return 'rm'
  return string.split("").reverse().join("");
}

export const calc = Calculator();

function Calculator() {
  return {
    add: function (num1, num2) {
      return num1 + num2;
    },

    subtract: function (num1, num2) {
      return num1 - num2;
    },

    divide: function (num1, num2) {
      return num1 / num2;
    },

    multiply: function (num1, num2) {
      return num1 * num2;
    },
  };
}
