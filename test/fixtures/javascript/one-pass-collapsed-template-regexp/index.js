function templateLength() {
	const s = `abc`;
	return s.length;
}
function templateChar() {
	const s = `abc`;
	return s[1];
}
function templateCompare() {
	const s = `abc`;
	return s[1] === "b";
}
function templateInterpolation(x) {
	const s = `a${x}c`;
	return s.length;
}
function regexpSource() {
	const r = /abc/i;
	return r.source;
}
function regexpIgnoreCase() {
	const r = /abc/i;
	return r.ignoreCase;
}
function regexpGlobal() {
	const r = /abc/i;
	return r.global;
}
function regexpCompare() {
	const r = /abc/i;
	return r.source === "abc";
}
console.log(
	templateLength(),
	templateChar(),
	templateCompare(),
	templateInterpolation("b"),
	regexpSource(),
	regexpIgnoreCase(),
	regexpGlobal(),
	regexpCompare()
);
