// A write that is an `if`'s whole body goes with the declaration that folded.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
var fallback = { member: 1 };
function name(value) {
	var held = value;
	if (held) held = fallback;
}
function member(value) {
	var held = make(value);
	if (held) held = fallback.member;
}
function chooses(value) {
	var held = value;
	if (held) held = fallback;
	else hit(1);
}
function otherwise(value) {
	var held = value;
	if (held) hit(1);
	else held = fallback;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(name(value)));
	log.push(String(member(value)));
	log.push(String(chooses(value)));
	log.push(String(otherwise(value)));
});
console.log(log.join());
