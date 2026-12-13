export function f(g) {
	if (g) {
		h();
	} else {
		const { a } = g;
		h(a);
	}
	// a comment
	g.forEach((x) => h(x));
}
