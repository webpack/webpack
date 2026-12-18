var foo = Math.random() > 2;
var bar = Math.random() > 2;
var baz = Math.random() > 2;
var baa = Math.random() > 2;
function f() {
	if (foo) return;
	console.log("f1");
	console.log("f2");
}
function g() {
	if (foo) return;
	if (bar) return;
	if (baz) return;
	if (baa) return;
	console.log("g1");
	console.log("g2");
}
f();
g();
f();
g();
