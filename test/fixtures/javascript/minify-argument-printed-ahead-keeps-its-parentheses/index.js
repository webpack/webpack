function h0(q) {
	return h2(0, (q, q));
}
function h2(y, x) {
	return y || x;
}
function k0(q) {
	return k2(0, (q, q));
}
function k2(y, x) {
	return x;
}
function m0(q) {
	return m2(0, (1, q + 1));
}
function m2(y, x) {
	return y || x * 2;
}
function n0(q) {
	return n2(0, (q, q));
}
function n2(y, x) {
	return y || x;
}
var seen = [];
function log() {
	seen.push(arguments.length + ":" + Array.prototype.join.call(arguments));
}
function a() {
	return 3;
}
log(h0(!0));
log(k0(!0));
log(m0(a()));
log(n0(a()));
console.log(seen.join(" "));
