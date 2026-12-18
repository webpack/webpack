function f() {
	if (a) try {
		return g();
	} catch {
		d;
	} finally {
		d;
	} else throw i();
}
