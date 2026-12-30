// A script global passed for a parameter may be set through the global object
// as the body runs.
var key;
for (key in { a: 1, b: 2 }) {
	(function (captured) {
		console.log(captured, (globalThis.key = "changed"), captured);
	})(key);
}
