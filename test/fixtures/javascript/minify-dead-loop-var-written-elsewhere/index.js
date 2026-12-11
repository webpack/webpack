function declaredBefore() {
	var q = 7;
	while (0) var q;
	return q;
}
function parameter(q) {
	while (false) {
		var q = 1;
	}
	return q;
}
function writtenBefore() {
	q = 3;
	while (0) {
		var q = 1;
	}
	return q;
}
function updatedAfter() {
	while (0) {
		var q = 1;
	}
	q++;
	return q;
}
function writtenInClosure() {
	while (0) {
		var q = 1;
	}
	function set() {
		q = 4;
	}
	set();
	return q;
}
function declaredAfter() {
	for (; 0; ) {
		var q = 1;
	}
	var q = 2;
	return q;
}
function testKnownLater() {
	var test = 1;
	test = 0;
	q = 3;
	while (test) {
		var q = 1;
	}
	return q;
}
console.log(
	declaredBefore(),
	parameter(9),
	writtenBefore(),
	updatedAfter(),
	writtenInClosure(),
	declaredAfter(),
	testKnownLater()
);
