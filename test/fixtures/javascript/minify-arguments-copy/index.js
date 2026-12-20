var log = [];
// Babel's rest copy prints as a slice of `arguments`.
function all() {
	for (var length = arguments.length, rest = Array(length), index = 0; index < length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
function past(first) {
	for (
		var length = arguments.length,
			rest = new Array(length > 1 ? length - 1 : 0),
			index = 1;
		index < length;
		index++
	)
		rest[index - 1] = arguments[index];
	return [first, rest];
}
// The index read after the loop keeps it.
function counted() {
	for (var length = arguments.length, rest = Array(length), index = 0; index < length; index++) {
		rest[index] = arguments[index];
	}
	return [index, rest];
}
// A parameter named `arguments` may hold any value.
function named(arguments) {
	for (var length = arguments.length, rest = Array(length), index = 0; index < length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
// A copy into a sloppy parameter shows in `arguments` as it runs.
function aliased(values) {
	for (var length = arguments.length, values = Array(length), index = 0; index < length; index++) {
		values[index] = arguments[index];
	}
	return values[0] === values;
}
log.push(aliased(1, 2));
log.push(all(), all(1, 2, 3), past(), past(1), past(1, 2, 3));
log.push(counted(4, 5), named("ab"), named({ length: 2, 0: "x" }));
console.log(JSON.stringify(log));
