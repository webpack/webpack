function apply(value, offset, callback) {
	return callback(value) + offset;
}

globalThis.run = (value, transform) =>
	apply(value, globalThis.offset, value => transform(value));

globalThis.offset = 1;
console.log(globalThis.run(2, value => value * 2));
