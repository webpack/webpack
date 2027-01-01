function choose(condition) { return condition ? null : 7; }
console.log(choose(true) === null);
console.log(choose(false));
