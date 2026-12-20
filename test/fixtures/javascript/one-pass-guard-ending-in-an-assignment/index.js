var t;
var c;
var calls = 0;
function g() {
	calls++;
	return "set";
}
function f(v) {
	c = v;
	if (t) return;
	t = g();
}
function h(v) {
	c = v;
	if (!t) return;
	t = g();
}
function k(v) {
	c = v;
	if (t) return;
	(t = g()), calls++;
}
k(0);
f(1);
f(2);
h(3);
console.log(t, c, calls);
