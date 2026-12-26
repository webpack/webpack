// What a call passes past a parameter nothing reads runs, whether or not that
// parameter has a default.
const log = [];
const pass = (value) => log.push(value);
function past() {
	(function (first = 0) {
		pass("body");
	})(0, pass("past"));
	pass("after");
}
function between() {
	(function (first, second = 0) {
		pass(first);
	})("read", 2, pass("third"));
	pass("after");
}
function unknown() {
	(function (first = 0) {
		pass("never");
	})(0, 1, missing);
	pass("never");
}
past();
between();
try {
	unknown();
} catch (error) {
	pass(error.name);
}
console.log(log.join());
