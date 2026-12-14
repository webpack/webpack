var state;
function assigned(x) {
	return (state = void console.log("assigned", x));
}
function sequenced(x) {
	return (state = x), (console.log("sequenced", x), void state++);
}
function nested(x) {
	return (state = (console.log("nested", x), void 0));
}
// A compound assignment's value is no `void`, so its `return` stays.
function compound(x) {
	return (state += void x);
}
console.log(assigned(1), state);
console.log(sequenced(2), state);
console.log(nested(3), state);
console.log(compound(4), state);

// Moving a function to its one call keeps that call's undefined value.
(function () {
	var label = "moved";
	var write = function (x) {
		return void console.log(label, x);
	};
	function shaped() {
		var value = { count: 1 };
		console.log("body", value);
		return void console.log("tail", value.count);
	}
	console.log(write(5), shaped());
})();
