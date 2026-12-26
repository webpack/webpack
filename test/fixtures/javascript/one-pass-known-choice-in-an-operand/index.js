// A conditional giving one constant either way tells the operation holding it
// its value, `NaN` here, and still runs its test.
var runs = 0;
function run() {
	return ++runs;
}
function subtracted() {
	var x = run();
	return (x ? "u" : "u") - 1 || "fallback";
}
function negated(x) {
	return (x ? "u" : "u") - (-1, true) || x;
}
function added() {
	var x = run();
	return ((x ? 1 : 1) + 1 && "both") || "neither";
}
console.log(subtracted(), negated("own"), added(), runs);
