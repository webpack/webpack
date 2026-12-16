function guard(foo, Var, open, que, bar, baz, arg0) {
	if (!(foo instanceof Var) || open) {
		arg0 = null;
	} else if (que || !(foo && bar)) {
		if (baz()) arg0 = null;
	}
	return arg0;
}
for (var open of [true, false])
	console.log(
		guard({}, Object, open, false, false, () => (console.log("baz"), false), 1)
	);
function simple(a, b, value) {
	if (a) value = 1;
	else if (b) value = 1;
	return value;
}
console.log(simple(false, true, 0), simple(false, false, 0));
