// `Boolean(a)` prints as `a` where its truth alone is read, as `!!a` as an
// operand or a branch, and as written where `Boolean` may be another function.
var log = [];
function check(value) {
	if (Boolean(value)) log.push("if");
	log.push(Boolean(value) ? 1 : 2, !Boolean(value));
	while (Boolean(value)) value = 0;
	do {
		value++;
	} while (Boolean(value < 2));
	log.push(value && Boolean(value), value ? Boolean(value - 2) : 3);
	if (value || !Boolean(log)) log.push("or");
}
function shadowed(Boolean, value) {
	return Boolean(value) ? 1 : 2;
}
function spread(values) {
	return Boolean(...values) ? 1 : 2;
}
check("");
check("a");
log.push(
	shadowed(function () {
		return 0;
	}, 1),
	shadowed(String, 0),
	spread([]),
	spread([1])
);
console.log(log.join());
