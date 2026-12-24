// Both `if`s agree on the form the inner one's unread write printed in.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function twice(value) {
	if (log.length) if (value) value = 0;
}
function thrice(value) {
	if (log.length) if (value !== 1) if (value) value = 0;
}
function follows(value) {
	if (log.length) if (value) value = 0;
	hit(1);
}
function calls(value) {
	if (log.length) if (value) value = make(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(twice(value)));
	log.push(String(thrice(value)));
	log.push(String(follows(value)));
	log.push(String(calls(value)));
});
console.log(log.join());
