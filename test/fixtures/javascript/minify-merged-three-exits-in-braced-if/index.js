function f(a, b) {
	if (!a) {
		var n = b.p;
		if (!n) return true;
		if (n.x) return true;
		if (n.z) return true;
		return n.y;
	}
	return 7;
}
