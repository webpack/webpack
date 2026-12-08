var target = { y: 0 },
	calls = 0;
function make() {
	return 1;
}
function use() {
	calls++;
	return 2;
}
function sequence() {
	if (!!(make(), (target.y = make()))) use();
	return target.y + ":" + calls;
}
function shift() {
	target.y = 0;
	if (!!(target.y <<= make())) use();
	return target.y + ":" + calls;
}
function call(t) {
	if (!!(make(), t.b())) use();
	return calls;
}
console.log(sequence(), shift(), call({ b: make }));
