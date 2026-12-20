function f(o) {
	if (o) {
		var unused = 1;
		g(o);
	}
	return o;
}
function g(o) {
	console.log("g", o);
}
f(1);
f(0);
