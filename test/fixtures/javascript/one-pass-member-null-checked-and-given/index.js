function size(options) {
	return options.size != null ? options.size : 10;
}
function swapped(options) {
	return options.size == null ? 10 : options.size;
}
function nested(options) {
	return options.a.b != null ? options.a.b : "none";
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter() {
	return counter.next != null ? counter.next : 0;
}
console.log(
	size({ size: 0 }),
	size({}),
	swapped({ size: null }),
	nested({ a: { b: false } }),
	getter()
);
