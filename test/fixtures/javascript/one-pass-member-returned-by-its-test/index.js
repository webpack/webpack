function label(options) {
	if (options.label) return options.label;
	return "none";
}
function enabled(options, value) {
	if (options.enabled) return value;
	return options.enabled;
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter() {
	if (counter.next) return counter.next;
	return 0;
}
console.log(
	label({ label: "x" }),
	label({}),
	enabled({ enabled: 1 }, "on"),
	enabled({ enabled: "" }, "on"),
	getter()
);
