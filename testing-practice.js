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

export function caesarCipher(string, key) {
  if (key < 0) return null
  
  const plaintextAlphabet = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p",
    "q",
    "r",
    "s",
    "t",
    "u",
    "v",
    "w",
    "x",
    "y",
    "z",
  ];
  let stringPositions = getPositions(string, plaintextAlphabet);

  let modKey = key > 26 ? key % 26 : key;

  let ciphertextAlphabet = getCipher(plaintextAlphabet, modKey);

  return encryption(stringPositions, ciphertextAlphabet)
}

function getCipher(alphabet, key) {
  let cipher = alphabet;
  for (let index = 0; index < key; index++) {
    cipher.push(cipher[0]);
    cipher.shift();
  }
  return cipher;
}

function getPositions(string, plaintextAlphabet) {
  let stringPositions = [];
  for (let index = 0; index < string.length; index++) {
    let position = plaintextAlphabet.indexOf(string.charAt(index));
    stringPositions.push(position);
  }
  return stringPositions;
}

function encryption(stringPositions, ciphertextAlphabet) {
  let ciphertext = "";
  stringPositions.forEach((element) => {
    ciphertext += ciphertextAlphabet[element];
  });
  return ciphertext;
}


