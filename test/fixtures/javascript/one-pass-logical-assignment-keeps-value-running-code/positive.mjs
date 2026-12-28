var effects = [];
function effect(value) {
	effects.push(value);
	return value;
}
function or(value) {
	var fallback = 3;
	value ||= fallback;
	return value;
}
function and(value) {
	var fallback = 4;
	value &&= fallback;
	return value;
}
function nullish(value) {
	var fallback = 5;
	value ??= fallback;
	return value;
}
console.log(effect("left"), or(0), effect("middle"), or(2), and(0), and(2), nullish(null), nullish(3), effect("right"));
console.log(effects.join("|"));
