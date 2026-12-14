function choose(value, fallback) {
	return typeof value > "u" ? "missing" : fallback;
}
function nested(value, fallback) {
	return typeof value < "u" ? value : typeof fallback < "u" ? fallback : "missing";
}
function compare(value, left) {
	return !((left ?? 16) === (typeof value > "u"));
}
function equalInline(value, left) {
	return left === function () { return typeof value > "u"; }();
}
function lessInline(value, right) {
	return function () { return typeof value > "u"; }() < right;
}
console.log(choose(void 0, 0), choose(null, 2), nested(void 0, 3));
console.log(compare(void 0, false), compare({}, 0));
console.log(equalInline(void 0, true), lessInline(0, 1));
// Keep the comparisons observable when the invariant preset drops local helpers.
globalThis.minifyEqualityCases = [choose, nested, compare, equalInline, lessInline];
