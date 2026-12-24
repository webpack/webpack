// A write stays where code that never runs sets the name again.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
function after(value) {
	value = make(value);
	hit(1);
	return value;
	if (false) {
		value = 0;
		hit(value);
	}
}
function before(value) {
	value = make(value);
	if (false) {
		value = 0;
		hit(value);
	}
	hit(1);
	return value;
}
function declared(value) {
	let result = make(value);
	result = make(result);
	if (false) {
		result = 0;
		hit(result);
	}
	hit(1);
	return result;
}
function looped(value) {
	value = make(value);
	for (; false; ) {
		value = 0;
		hit(value);
	}
	hit(1);
	return value;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(after(value)));
	log.push(String(before(value)));
	log.push(String(declared(value)));
	log.push(String(looped(value)));
});
console.log(log.join());
