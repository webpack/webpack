const zero = () => 0;
const none = () => null;
function log(value) {
	console.log(value);
}
function element() {
	var a;
	return (a = [, 0][1]) === null || a === void 0 ? void 0 : a.length;
}
function character() {
	var a;
	return (a = "ab".charAt(1)) == null ? void 0 : a.length;
}
function returned() {
	var a;
	return (a = zero()) != null ? a.toString() : void 0;
}
function nothing() {
	var a;
	return (a = none()) == null ? void 0 : a.length;
}
log(element());
log(character());
log(returned());
log(nothing());
