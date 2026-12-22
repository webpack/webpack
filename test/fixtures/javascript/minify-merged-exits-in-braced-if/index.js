function f(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) return true;
		if (n.x) return true;
		return n.y;
	}
	return 7;
}
