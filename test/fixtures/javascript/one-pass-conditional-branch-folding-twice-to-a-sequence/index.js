var seen = [];
function f(v) {
	seen.push(v);
	return v;
}
var a = f(1) ? 1 && ((0, -4) || 0) : 0;
var b = f(0) ? 0 : 1 && ((0, -5) || 0);
console.log(a, b, seen);
