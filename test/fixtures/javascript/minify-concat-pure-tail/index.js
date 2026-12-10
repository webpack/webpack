function f(arr) { return [].concat(arr, arr.pop()).concat(1) }
console.log(JSON.stringify(f([1, 2, 3])));
