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

export function Calculator() {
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
  if (key < 0) return null;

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
  //clean string at start and add to end?
  //run string with through with spaces & pun etc

  let stringPositions = getPositions(string, plaintextAlphabet);

  let modKey = key > 26 ? key % 26 : key;

  let ciphertextAlphabet = getCipher(plaintextAlphabet, modKey);

  let ciphertext = encryption(stringPositions, ciphertextAlphabet);

  let stringCases = recordStringCases(string);

  return getCiphertextCases(ciphertext, stringCases);
}

function getPositions(string, plaintextAlphabet) {
  let stringLowerCase = string.toLowerCase();
  let stringPositions = [];
  for (let index = 0; index < string.length; index++) {
    if (plaintextAlphabet.indexOf(stringLowerCase.charAt(index)) > 0) {
      let position = plaintextAlphabet.indexOf(stringLowerCase.charAt(index));
      stringPositions.push(position);
    } else {
      stringPositions.push(stringLowerCase.at(index));
    }
  }
  return stringPositions;
}

function getCipher(alphabet, key) {
  let cipher = alphabet;
  for (let index = 0; index < key; index++) {
    cipher.push(cipher[0]);
    cipher.shift();
  }
  return cipher;
}

function encryption(stringPositions, ciphertextAlphabet) {
  let ciphertext = "";
  stringPositions.forEach((element) => {
    if (Number.isInteger(element)) {
      ciphertext += ciphertextAlphabet[element];
    } else {
      ciphertext += element;
    }
  });
  return ciphertext;
}

function recordStringCases(string) {
  let stringAllUpperCase = string.toUpperCase();
  let stringCases = "";
  for (let index = 0; index < string.length; index++) {
    if (string.charAt(index) === stringAllUpperCase.charAt(index)) {
      stringCases += "u";
    } else {
      stringCases += "l";
    }
  }
  return stringCases;
}

function getCiphertextCases(ciphertext, stringCases) {
  let array = ciphertext.split("");
  for (let index = 0; index < ciphertext.length; index++) {
    if (stringCases.charAt(index) === "u") {
      array[index] = array[index].toUpperCase();
    }
  }
  return array.join("");
}

export function analyzeArray(array) {
  let average = getAverageArray(array);
  let min = getMinArray(array);
  let max = getMaxArray(array);
  let length = array.length;
  return { average, min, max, length };
}

function getAverageArray(array) {
  let sum = 0;
  array.forEach((element) => {
    sum += element;
  });
  return sum / array.length;
}

function getMinArray(array) {
  let min = array[0];
  array.forEach((element) => {
    if (element < min) {
      min = element;
    }
  });
  return min;
}

function getMaxArray(array) {
  let max = array[0];
  array.forEach((element) => {
    if (element > max) {
      max = element;
    }
  });
  return max;
}
