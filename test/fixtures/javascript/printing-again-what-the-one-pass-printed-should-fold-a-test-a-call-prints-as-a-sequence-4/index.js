function m() {
	g();
	h();
	return 1;
}
f(!m() ? a : b);
f(
	(() => {
		g();
		return 0;
	})()
		? a
		: b
);
