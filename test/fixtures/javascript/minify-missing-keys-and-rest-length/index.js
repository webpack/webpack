console.log({ b: 2 }.a, { b: 2 }["c"], { 0: 1 }[1], ["foo"][1]);
console.log({ b: 2 }.toString === Object.prototype.toString);
(function (...values) {
	console.log(values.length);
})(1, 2, 3);
(function (first, ...rest) {
	console.log(rest.length);
})();
(function (value) {
	console.log(value && value, value || value);
})(0);
