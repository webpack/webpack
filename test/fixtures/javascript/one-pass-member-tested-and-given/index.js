function name(options) {
	return options.name ? options.name : "anonymous";
}
function nested(options) {
	return options.a.b ? options.a.b : 0;
}
function indexed(list) {
	return list[0] ? list[0] : "none";
}
function missing(options) {
	try {
		return options.name ? options.name : "anonymous";
	} catch (error) {
		return error.name;
	}
}
var counter = {
	count: 0,
	get next() {
		return ++this.count;
	}
};
function getter() {
	return counter.next ? counter.next : 0;
}
console.log(
	name({ name: "x" }),
	name({}),
	nested({ a: { b: 2 } }),
	indexed([]),
	missing(null),
	getter()
);
