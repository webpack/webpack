// A `!` of a `typeof` and `null` test keeps both sides' sense.
var log = [];
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function isPrimitive(value) {
	return !(typeof value === "object" && value !== null);
}
function isBoolean(value) {
	return !!(typeof value === "object" && value !== null);
}
function isObject(value) {
	return !(typeof value !== "object" || value === null);
}
function isObjectLoosely(value) {
	return !(typeof value !== "object" || value == null);
}
function guards(value) {
	if (!(value !== null && typeof value === "object")) hit(value);
}
function leaves(value) {
	if (!(value !== null && typeof value === "object")) return;
	hit(value);
	other(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(isPrimitive(value)));
	log.push(String(isBoolean(value)));
	log.push(String(isObject(value)));
	log.push(String(isObjectLoosely(value)));
	log.push(String(guards(value)));
	log.push(String(leaves(value)));
});
console.log(log.join());
