var log = [];
function check(value) {
	return [
		null === value,
		undefined === value,
		void 0 == value,
		true === value,
		-1 === value,
		2 == value,
		"a" !== value,
		"object" == typeof value
	].join();
}
function pick(value) {
	switch (1) {
		case value:
			return "one";
		default:
			return "other";
	}
}
function grouped(value) {
	switch (2) {
		case log.push(value) || 2:
			log.push("matched");
	}
}
grouped("x");
console.log(check(null), check(-1), check(2), check("a"), pick(1), pick(2), log.join());
