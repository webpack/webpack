function f1(x, y) {
	return [x + y];
}
function f2(x, y) {
	var z = x + y;
	return [x, typeof x, z];
}
function f3(x, y) {
	return [typeof f, x, y];
}
globalThis.functions = [f1, f2, f3];
console.log(f1(1, 2), f2(3, 4), f3(5, 6));
