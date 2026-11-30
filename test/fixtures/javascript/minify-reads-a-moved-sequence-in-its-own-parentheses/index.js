// A value a call printing as its function's statements and returned value sets
// reads in the parentheses that call printed, a loop's head too.
function read() {
	console.log("read");
	return 0;
}
function looped() {
	for (var a = read(), b = !a; ; ) return b;
}
console.log(looped());
