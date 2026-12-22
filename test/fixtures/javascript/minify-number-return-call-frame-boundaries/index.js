(function () {
	function Construct() { return 0; }
	Construct.prototype.valueOf = function () { console.log("unexpected-new-coercion"); return 0; };
	console.log("new", new Construct() === 0);
	async function asynchronous() { return 0; }
	const oldValueOf = Promise.prototype.valueOf;
	Promise.prototype.valueOf = function () { console.log("unexpected-async-coercion"); return 0; };
	try { console.log("async", asynchronous() === 0); }
	finally { Promise.prototype.valueOf = oldValueOf; }
	function* generator() { return 0; }
	generator.prototype.valueOf = function () { console.log("unexpected-generator-coercion"); return 0; };
	console.log("generator", generator() === 0);
	function numeric(value) { return value >>> 0; }
	console.log("number", numeric("0") === 0);
})();
