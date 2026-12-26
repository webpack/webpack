// What a joined statement runs first lifts out of an operand only where the
// value left there was not known, as what holds it is decided by then.
var o = { q: 1 };
function compared() {
	if (((o.q, 0) > !1) === (arguments[0], "a")) console.log("same");
	else console.log("other");
}
// A branch returning at once leaves the rest listed once.
var loader = {
	load: function (options, then) {
		if (options.sync) {
			console.log("sync");
			if (then) {
				then(options);
			} else {
				return options;
			}
		} else {
			return "later";
		}
	}
};
compared();
console.log(
	loader.load({}),
	loader.load({ sync: 1 }),
	loader.load({ sync: 2 }, console.log)
);
