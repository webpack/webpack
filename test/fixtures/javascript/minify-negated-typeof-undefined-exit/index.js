// The negated `typeof` relation an exit negates again flips back whole.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function defined(value) {
	if (!(typeof value !== "undefined")) return;
	hit(value);
	other(value);
}
function missing(value) {
	if (!(typeof value === "undefined")) return;
	hit(value);
	other(value);
}
function returns(value) {
	if (!(typeof value !== "undefined")) return hit(value);
	other(value);
}
function loops(value) {
	for (; !(typeof value !== "undefined"); ) value = hit(value);
	return value;
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(defined(value)));
	log.push(String(missing(value)));
	log.push(String(returns(value)));
	log.push(String(loops(value)));
});
console.log(log.join());
