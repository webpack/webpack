function f1(x) {
	var a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
	return b + (function() { return d - a * e - c; })();
}
function f2(x) {
	var a = 4, b = x.prop, c = 5, unused = sideeffect1(), e = sideeffect2();
	return b + (function() { return -a * e - c; })();
}
function earlyRead(x) {
	var before = a, a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
	return before + b + (function() { return d - a * e - c; })();
}
function earlyClosure(x) {
	var before = read(), a = 4, b = x.prop, c = 5, d = sideeffect1(), e = sideeffect2();
	return before + b + (function() { return d - a * e - c; })();
	function read() { return a; }
}
