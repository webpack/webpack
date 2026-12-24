// An operand that swapped its own operator, or opens with `(`, keeps its group.
var log = [];
function make(value) {
	log.push("make");
	return value ? "made" : value === 0 ? 1 : value;
}
function hit(value) {
	log.push("hit" + String(value));
	return true;
}
function other(value) {
	log.push("other" + String(value));
	return false;
}
function same(value) {
	!value || (!value && hit(value));
}
function choice(value) {
	!value || (value === 1 ? make(value) : other(value)) || hit(value);
}
function writes(value) {
	var made;
	!value || ((made = make(value)) || hit(made));
	return made;
}
function runs(value) {
	!value || ((other(value), make(value)) || hit(value));
}
function nested(value) {
	!value || (!make(value) && hit(value));
}
[null, undefined, 0, 1, "", "text", { a: 1 }, true].forEach(function (value) {
	log.push(String(same(value)));
	log.push(String(choice(value)));
	log.push(String(writes(value)));
	log.push(String(runs(value)));
	log.push(String(nested(value)));
});
console.log(log.join());
