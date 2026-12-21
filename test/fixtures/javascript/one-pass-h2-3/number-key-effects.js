function element() {
	console.log("element");
}
function key() {
	console.log("key");
	return NaN;
}
console.log([element(), 2][NaN]);
console.log([1, 2][key()], [1, 2][(console.log("sequence"), NaN)]);
console.log([1, 2][+void console.log("numeric key")]);
console.log([1, 2][Infinity], [1, 2][-Infinity], [1, 2][0 / 0]);
