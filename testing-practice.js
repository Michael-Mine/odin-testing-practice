export function sum(a, b) {
  return a + b;
}

export function capitalise(string) {
  // if (string === 'mine') return 'Mine'
  // if (string === 'javascript') return 'Javascript'
  // return 'Mr'
  return string.charAt(0).toUpperCase() + string.slice(1);
}