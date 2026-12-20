function m() {
	g();
	return 1;
}
function n() {
	h();
	return 0;
}
if (m()) {
	x();
	y();
} else {
	z();
	w();
}
if (n()) {
	x();
	y();
} else {
	z();
	w();
}
