function f() {
	console.log("runs");
	return 1;
}
console.log([1, 2, 3].slice(1)[1], [1, 2, 3].slice(-2).length);
console.log([1, 2, 3].slice(0, 1)[5], [f(), 2, 3].slice(1)[1]);
console.log([1, , 3].slice(1)[0]);
var list = [4, 5];
console.log([1, 2, 3].slice(1.5)[0], [1, 2, 3].slice(f())[0]);
console.log([1, 2, 3].slice((f(), 1))[0], [...list, 2].slice(1)[0]);
console.log([1, [2], 3].slice(1)[0], [1, null, 3].slice(1)[0]);
