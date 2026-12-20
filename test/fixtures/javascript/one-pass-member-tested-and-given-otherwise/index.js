function enabled(options, value) {
	return options.enabled ? value : options.enabled;
}
function nested(options) {
	return options.a.b ? options.a.b + 1 : options.a.b;
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter(value) {
	return counter.next ? value : counter.next;
}
console.log(
	enabled({ enabled: true }, "on"),
	enabled({ enabled: 0 }, "on"),
	nested({ a: { b: 2 } }),
	nested({ a: { b: "" } }),
	getter("x"),
	counter.count
);
