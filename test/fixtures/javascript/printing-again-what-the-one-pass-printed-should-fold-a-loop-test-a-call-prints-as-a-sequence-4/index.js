var c = 0;
function bump() {
	c++;
	return 0;
}
if (t()) {
	var b = 5;
	for (; bump(), 0; );
}
k(c);
