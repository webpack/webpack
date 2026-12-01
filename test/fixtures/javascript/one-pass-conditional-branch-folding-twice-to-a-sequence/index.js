var seen = [];
var c = 0;
function f(v) {
	seen.push(v);
	return v;
}
var a = f(1) ? 1 && ((0, -4) || 0) : 0;
var b = f(0) ? 0 : 1 && ((0, -5) || 0);
var d = f(1) ? 1 && (((c = 1), -6) || 0) : 0;
console.log(a, b, d, c, seen);
