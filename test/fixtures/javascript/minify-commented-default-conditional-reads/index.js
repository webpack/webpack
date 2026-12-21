var n = 2;
function report(label, run) {
	try {
		console.log(label, run());
	} catch (e) {
		console.log(label, e.name);
	}
}
function legal(first = (() => /*! keep-default-test */ next ? n : n)(), next = 0) {
	return first;
}
function ordinary(first = (() => /* keep ordinary default */ next ? n : n)(), next = 0) {
	return first;
}
report("legal", function () { return legal(); });
report("ordinary", function () { return ordinary(); });
