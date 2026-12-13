function guarded(a, b, c) {
	if (!a) return;
	if ((b || c) && true) return "guarded";
}
function nullish(a, b, c) {
	if (!a) return;
	if ((b ?? c) && true) return "nullish";
}
function compared(a, b, c) {
	if (!a) return;
	if ((b == c || c) && 1) return "compared";
}
function nested(a, b, c) {
	if (a) {
		if ((b || c) && !0) return "nested";
	}
}
function operand(a, b, c) {
	return a && ((b || c) || false) ? 1 : 2;
}
function negated(a, b, c) {
	return !(!(b || c) && true);
}
const values = [0, 1, null];
const results = [];
for (const a of values) {
	for (const b of values) {
		for (const c of values) {
			results.push(
				guarded(a, b, c),
				nullish(a, b, c),
				compared(a, b, c),
				nested(a, b, c),
				operand(a, b, c),
				negated(a, b, c)
			);
		}
	}
}
console.log(results.join());
