function left(x, next) {
	var w = next(), v = next(), c = v - x, b = w = x;
	return b - c;
}
function right(x, next) {
	var w = next(), v = next(), b = w = x, c = v - x;
	return c - b;
}
function observed(x, next) {
	var w = next(), v = next(), b = w = x, c = v - x;
	return [c - b, w];
}
function aliased(x) {
	var w, b = w = x, c = arguments[0] = 9;
	return c - b;
}
var count = 0;
function next() {
	return ++count;
}
for (const calculate of [left, right, observed, aliased]) {
	console.log(String(calculate(4, next)), count);
}
