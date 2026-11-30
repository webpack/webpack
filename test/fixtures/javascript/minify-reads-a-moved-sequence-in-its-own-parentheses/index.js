// A value a call printing as its function's statements and returned value sets
// reads in the parentheses that call printed, a loop's head too; with no
// statement printing, the read parenthesizes the value itself.
function read() {
	console.log("read");
	return 0;
}
function looped() {
	for (var a = read(), b = !a; ; ) return b;
}
function sum(x, y) {
	void 0;
	return x + y;
}
function summed(x, y) {
	var a = sum(x, y);
	var b = !a;
	console.log("summed");
	return b;
}
console.log(looped(), summed(JSON.parse("1"), JSON.parse("-1")));
