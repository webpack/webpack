function m() {
	g();
	return 1;
}
function n() {
	h();
	return 0;
}
function p() {
	k();
	return null;
}
f(m() && a);
f(n() || b);
f(p() ?? c);
