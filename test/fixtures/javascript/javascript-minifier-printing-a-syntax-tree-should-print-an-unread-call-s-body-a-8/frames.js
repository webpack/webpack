function scalar(a) {
	if (a) return arguments[0];
	return this && this.label;
}
function captured(a) {
	return function () {
		return a;
	};
}
function named(a) {
	return named.name + a;
}
function rest(...a) {
	return a.length;
}
function defaults(a = (console.log("default"), 4)) {
	return a;
}
function destructured({ a }) {
	return a;
}
console.log(
	scalar.call({ label: "this" }, 0),
	scalar(1),
	captured(2)(),
	named(3),
	rest(1, 2),
	defaults(),
	destructured({ a: 6 })
);
function observed() {
	try {
		return typeof observed.caller;
	} catch (e) {
		return e.name;
	}
}
console.log(observed());
