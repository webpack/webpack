var n = 0;
function c() {
	return n++ < 3;
}
function b() {
	return true;
}
function f(g) {
	var y = g();
	for (; c(); )
		if (b()) var q = y;
		else break;
}
f(function () {
	return 1;
});
console.log(n);
