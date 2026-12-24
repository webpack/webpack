// `!!a(b)` prints `a(b)`, whose `(` is the call's, not one a `!` took.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function a(value) {
	log.push("a");
	return value === 1;
}
function guards(value) {
	if (!!a(value)) hit(value);
}
function leaves(value) {
	if (!!a(value)) return;
	hit(value);
}
function loops(value) {
	if (!!a(value)) return;
	for (var i = 0; i < 2; i++) hit(value);
}
function chooses(value) {
	if (!!a(value)) hit(value);
	else other(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(guards(value)));
	log.push(String(leaves(value)));
	log.push(String(loops(value)));
	log.push(String(chooses(value)));
});
console.log(log.join());
