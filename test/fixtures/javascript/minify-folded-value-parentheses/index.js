var o = { p: { q: 1 } };
function C() {
	this.z = 1;
}
function attempt(label, run) {
	try {
		console.log(label, run());
	} catch (error) {
		console.log(label, "threw", error.name);
	}
}

attempt("sequence member", function () {
	return (true, undefined).x;
});
attempt("sequence computed", function () {
	return delete (1, undefined)[0];
});
attempt("sequence infinity", function () {
	return (1, Infinity)[0];
});
attempt("sequence optional member", function () {
	return (1.5, Infinity)?.x;
});
attempt("sequence new", function () {
	return new (0, undefined)();
});
attempt("array element member", function () {
	return [, undefined][1].x;
});
attempt("array element nested", function () {
	return [[undefined]][0][0].x;
});
attempt("sequence member item", function () {
	return (1, [undefined][0]).x;
});
attempt("sequence negative read", function () {
	var a = -1;
	return (0, a).x;
});
attempt("array negative read", function () {
	var a = -1;
	attempt(
		"array negative read inner",
		function (v) {
			return v;
		},
		a,
		a
	);
	return [a][0].x;
});
attempt("sequence boolean read", function () {
	var a = true;
	return (0, a).x;
});
attempt("sequence conditional read", function () {
	var a = o.p ? 1 : 2;
	return (0, a).x;
});
attempt("sequence arrow read", function () {
	var a = () => 1;
	return (0, a).x;
});
attempt("sequence new read", function () {
	var a = true;
	return new (0, a)();
});
attempt("class heritage element", function () {
	return typeof class A extends [void 0][0] {};
});
attempt("class heritage boolean", function () {
	return typeof class A extends [true][0] {};
});
attempt("class heritage read", function () {
	var a = false;
	return typeof class A extends a {};
});

console.log("array unary", typeof [void 0][0], void [void 0][0], ![void 0][0]);
console.log("array binary", [void 0][0] + 1, 1 + [void 0][0]);
console.log("array argument", [void 0][0]);
console.log("sequence value", (0, undefined), (1, Infinity)[0]);
console.log("sequence number", (1.5, 2).a, (1, "s").length);
console.log("sequence member kept", (0, o.p).q);
console.log("sequence new kept", new (0, C)().z);
