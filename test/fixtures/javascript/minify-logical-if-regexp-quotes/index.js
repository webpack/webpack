function sequenceBody(t, s) {
	if (t) s.push(/'/), s.push(/'/);
	return s.length;
}
console.log(sequenceBody(0, []), sequenceBody(1, []));
function doubleQuote(t, s) {
	if (t) s.push(/"/), s.push(/"/);
	return s.length;
}
console.log(doubleQuote(0, []), doubleQuote(1, []));
function backtick(t, s) {
	if (t) s.push(/`/), s.push(/`/);
	return s.length;
}
console.log(backtick(0, []), backtick(1, []));
function conditionalBody(t, a, b, c) {
	if (t) a(/'x/) ? b(/'x/) : c();
}
var pushed = [];
function push(value) {
	pushed.push(String(value));
	return value;
}
conditionalBody(0, push, push, push);
conditionalBody(1, push, push, push);
console.log(pushed.join());
