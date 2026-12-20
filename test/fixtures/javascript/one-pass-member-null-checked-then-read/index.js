function length(options) {
	return options.items != null ? options.items.length : void 0;
}
function called(options) {
	return options.handler == null ? undefined : options.handler(2);
}
function method(options) {
	return options.target != null ? options.target.name() : void 0;
}
var counter = {
	count: 0,
	get next() {
		return { value: ++this.count };
	}
};
function getter() {
	return counter.next != null ? counter.next.value : void 0;
}
console.log(
	length({ items: [1, 2] }),
	length({ items: null }),
	called({ handler: (n) => n * 2 }),
	called({}),
	method({
		target: {
			label: "t",
			name() {
				return this.label;
			}
		}
	}),
	getter()
);
