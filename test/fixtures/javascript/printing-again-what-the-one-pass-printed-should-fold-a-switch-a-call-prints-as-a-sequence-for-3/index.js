function m() {
	g();
	return 2;
}
function n() {
	h();
	return 1;
}
switch (m()) {
	case 1:
		x();
	case 2:
		y();
	case 3:
		z();
}
switch (n()) {
	case 1:
		w();
		break;
	case 1:
		q();
}
