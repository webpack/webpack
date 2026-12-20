function m() {
	g();
	return 1;
}
function h() {
	if (m()) return 1;
	return 2;
}
k(h());
