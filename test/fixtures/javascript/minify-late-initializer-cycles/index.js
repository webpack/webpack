// An initializer comparing its own name with itself.
function own() {
	var x = x === x;
	return x;
}
console.log(own());
// Initializers comparing each other's names, in two and in three.
function mutual() {
	var a = b === b;
	var b = a !== a;
	return [a, b];
}
console.log(mutual().join());
function ring() {
	var c = e !== e;
	var d = c === c;
	var e = d != d;
	return [c, d, e];
}
console.log(ring().join());
// One that ends still folds.
function chain() {
	var f = 1;
	var g = f === f;
	return g === g;
}
console.log(chain());
