// Only the symbols say how `concat` joins, never properties of their names.
Array.species = 1;
Array.prototype.isConcatSpreadable = false;
console.log([1, 2].concat(3, [4]).length);
