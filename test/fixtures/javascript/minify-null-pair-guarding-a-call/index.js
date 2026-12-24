// `x===null||x===undefined` left of `&&` prints as the `==null` it is.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function guards(value) {
	(value === null || value === undefined) && hit(value);
}
function first(value) {
	(value === undefined || value === null) && hit(value);
}
function types(value) {
	(value === null || typeof value === "undefined") && hit(value);
}
function skips(value) {
	(value !== null && value !== undefined) || hit(value);
}
function chained(value) {
	value = make(value);
	!value || value === undefined || value === null || hit(value);
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(guards(value)));
	log.push(String(first(value)));
	log.push(String(types(value)));
	log.push(String(skips(value)));
	log.push(String(chained(value)));
});
console.log(log.join());
