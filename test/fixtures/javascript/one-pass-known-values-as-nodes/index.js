var log = [];
function id(value) {
	log.push(value);
	return value;
}
// Two templates of text alone are two strings, not one.
function alike(q, h) {
	return q === 3 ? `(text)` : id(q) && h ? `(start)` : ``;
}
log.push(alike(3), alike(1, 1), alike(0, 1));
// A comparison with `null` stays one where its value goes on.
function chained() {
	let x = (() => 7)();
	return x != null ? x.y : void 0;
}
log.push(chained());
// A boolean moved into `**` takes parentheses.
function power(n) {
	var truth = !!"a";
	return [truth ** n];
}
log.push(power(2)[0], power(0)[0]);
// An infinity divided out keeps its own.
log.push(~{ a: -Infinity }?.a, -(1 / 0), 2 * Infinity, 1 / -0, "a" + void 0);
// A mapped, an optional and a deleted read.
var gone = 1;
log.push({ a: "b" }?.a.length, [1, 2][1], "xy"[0], delete { a: 1 }.a);
console.log(log.map(String).join());
