function m() {
	g();
	return 2;
}
switch (m()) {
	case 1:
		x();
		break;
	case 2:
		y();
		break;
	default:
		z();
}
