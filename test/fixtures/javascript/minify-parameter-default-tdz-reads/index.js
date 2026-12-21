var n = 2;
function report(a, n) {
	try {
		console.log(a, n());
	} catch (e) {
		console.log(a, e.name);
	}
}
function later(a = next ? n : n, next = 0) {
	return a;
}
function self(a = a ? n : n) {
	return a;
}
function nested(a = (() => next ? n : n)(), next = 0) {
	return a;
}
function earlier(b, a = b ? n : n) {
	return a;
}
function body(a) {
	a++;
	console.log("body", a);
	return a ? n : n;
}
report("later", function () { return later(); });
report("self", function () { return self(); });
report("nested", function () { return nested(); });
report("earlier", function () { return earlier(1); });
report("written body", function () { return body(1); });
report("argument order", function () {
	return later(void 0, (console.log("argument"), 1));
});
report("argument throw", function () {
	return later(void 0, (function () {
		console.log("throwing argument");
		throw new TypeError("argument");
	})());
});
