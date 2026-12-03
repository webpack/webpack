var log = [];
function either(value) {
	value = value || { made: true };
	return value;
}
function both(value) {
	value = value && value.inner;
	log.push(value);
	return value;
}
function nullish(value, other) {
	value = value ?? (other || "fallback");
	log.push(value);
	return value;
}
function constant() {
	const kept = 0;
	try {
		// eslint-disable-next-line no-const-assign
		kept = kept || 1;
	} catch (error) {
		return error.name;
	}
	return kept;
}
var holder = {
	set slot(value) {
		log.push("set");
	},
	get slot() {
		return 1;
	}
};
holder.slot = holder.slot || 2;
console.log(
	either(0),
	either("set"),
	both({ inner: 3 }),
	both(null),
	nullish(undefined, 0),
	nullish(false, 1),
	constant(),
	log
);
