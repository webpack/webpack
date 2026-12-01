var marked = 0;

function mark() {
	marked++;
	return 1;
}

define([mark()] ? ["./a"] : [], function (a) {
	return a + marked;
});
