class Handler {
  process(type) {
    if (type === 'alpha') {
      const code = 'A';
      return code;
    }
    if (type === 'beta') {
      const code = 'B';
      return code;
    }
    return 'X';
  }
}

const h = new Handler();
console.log(h.process('alpha'));
console.log(h.process('beta'));
console.log(h.process('gamma'));
