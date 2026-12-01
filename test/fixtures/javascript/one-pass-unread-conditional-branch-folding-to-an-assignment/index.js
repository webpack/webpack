var seen = [];
var x = { a: 1 };
function f(v) {
	seen.push(v);
	return v;
}
f(0) ? 0 : 1 && (x.a = 2);
f(1) ? 0 : 1 && (x.a = 3);
f(1) ? 1 && (x.b = 4) : 0;
console.log(seen, x);
