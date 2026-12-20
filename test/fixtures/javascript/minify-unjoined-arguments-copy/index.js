var log = [];
// TypeScript's copy with its array declared apart prints as a copy of `arguments`.
function all() {
	var rest = [];
	for (var index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
function past(first) {
	var rest = [];
	for (var index = 1; index < arguments.length; index++) {
		rest[index - 1] = arguments[index];
	}
	return [first, rest];
}
// A statement between the array and the loop keeps both.
function between() {
	var rest = [];
	log.push(rest.length);
	for (var index = 0; index < arguments.length; index++) {
		rest[index] = arguments[index];
	}
	return rest;
}
log.push(all(), all(1, 2), past(), past(1, 2, 3), between(4, 5));
console.log(JSON.stringify(log));
