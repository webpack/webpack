// A `case`'s test and what a pattern takes apart run before what reads after them.
var log = [];
function make(value) {
	log.push("make" + String(value));
	return value ? 0 : "made";
}
function hit(value) {
	log.push("hit" + String(value));
	return value;
}
function tests(value) {
	switch (value) {
		case (value = 0):
			hit(value);
			break;
		case (value = "text"):
			hit(value);
	}
}
function declares(value) {
	var { [value]: held } = (hit((value = "a")), { a: 1, 1: 2 });
	return held;
}
function assigns(value) {
	var held;
	({ [value]: held } = (hit((value = "a")), { a: 1, 1: 2 }));
	return held;
}
function defaults(value) {
	var held;
	[held = value] = hit((value = []));
	return typeof held;
}
function nests(value) {
	var { b: { [value]: held } = (hit((value = "a")), { a: 1 }) } = {};
	return held;
}
[null, 0, 1, "text"].forEach(function (value) {
	log.push(String(tests(value)));
	log.push(String(declares(value)));
	log.push(String(assigns(value)));
	log.push(String(defaults(value)));
	log.push(String(nests(value)));
});
console.log(log.join());
