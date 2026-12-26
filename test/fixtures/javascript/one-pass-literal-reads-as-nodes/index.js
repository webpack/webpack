// What a read off a literal gives stands in its place, once, and what
// building the literal runs keeps its parentheses as an argument.
var log = [];
function track(value) {
	log.push(value);
	return value;
}
function count() {
	return arguments.length;
}
console.log(count(("a", [track(1), track(2)][0.5])));
console.log([track(3), 4][5], ({ a: track(5) }).missing);
var shared = { spacing: { type: "boolean", value: true } };
var options = { spacing: shared.spacing };
console.log(options.spacing.type, JSON.stringify(options));
console.log(((1, { quote: { value: 6 } }).quote).value);
console.log({ a: track(7), run: () => 8 }.run());
console.log(typeof [function () {}][0], [...[, 9]].length, count(...[, 10], 11));
console.log(typeof [undeclared => undeclared][0], Number.EPSILON > 0, -Number.MAX_SAFE_INTEGER);
try {
	console.log(typeof [missing][0]);
} catch (error) {
	console.log(error.name);
}
console.log(log.join());
