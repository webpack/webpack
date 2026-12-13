export function f(g) {
	if (g) {
		h();
	} else {
		var i = 1, a = { b: 2 };
		h(i, a);
	}
	return i;
}
