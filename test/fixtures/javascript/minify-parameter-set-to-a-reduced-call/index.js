// A parameter declared at its call is set to what a call printing as its
// value gives, with all that call runs first.
const log = [];
const note = (...values) => (log.push(values.join()), values[0]);
(function () {
	function first() {
		note(1);
		note(2);
		return 0;
	}
	function second(value) {
		var texts = [String(value)];
	}
	second(first());
})();
(function () {
	function give(key, value) {
		note(key, value);
		return note(6, "given") - 5;
	}
	function take(value) {
		let set = note(note(3));
		var texts = [String(value).replace(/1/g, "y")];
		return note(value) === set ? value : String(set);
	}
	take(give(4, 5));
	note("end");
})();
console.log(log.join("|"));
