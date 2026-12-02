var seen = [];
function y(f) {
	f();
	return 0;
}
function g() {
	var p = seen.push.bind(seen);
	if (y(function () { p(a++); })) return;
	var a;
}
g();
console.log(seen);
