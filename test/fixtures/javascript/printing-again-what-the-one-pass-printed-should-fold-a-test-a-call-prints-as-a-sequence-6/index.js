function m() {
	return g(), 1;
}
function n() {
	return h(), 0;
}
f((m(), a));
f(n() ? a : b);
