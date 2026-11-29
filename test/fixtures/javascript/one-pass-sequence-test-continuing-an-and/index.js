var b = 1;
function guarded(a) {
	if (a) return;
	if (((b = 0) || 1) && 0) var z;
	return z;
}
function braced(t) {
	if (t) {
		if (((b = 2) || "set") && 0) var y;
	}
	return y;
}
console.log(guarded(true), b, guarded(false), b, braced(true), b);
