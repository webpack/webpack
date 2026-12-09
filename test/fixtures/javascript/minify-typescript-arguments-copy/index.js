var log = [];
// TypeScript's rest copy prints as a copy of `arguments`.
function all() {
	for (var rest = [], index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
function past(first) {
	for (var rest = [], index = 2; index < arguments.length; index++)
		rest[index - 2] = arguments[index];
	return [first, rest];
}
// The index read after the loop keeps it.
function counted() {
	for (var rest = [], index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return [index, rest];
}
// A parameter named `arguments` may hold any value.
function named(arguments) {
	for (var rest = [], index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
// A copy into a sloppy parameter shows in `arguments` as it runs.
function aliased(values) {
	for (var values = [], index = 0; index < arguments.length; index++) {
		values[index] = arguments[index];
	}
	return values[0] === values;
}
log.push(aliased(1, 2));
log.push(all(), all(1, 2, 3), past(), past(1), past(1, 2, 3));
log.push(counted(4, 5), named("ab"), named({ length: 2, 0: "x" }));
console.log(JSON.stringify(log));
