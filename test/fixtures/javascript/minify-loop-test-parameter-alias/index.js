function count(value, limit, touch) {
	for (; (saved = value), touch() && saved !== limit; ) {
		console.log(value);
		return 1;
	}
	var saved;
	return 0;
}
function mapped(value) {
	var saved;
	for (; (saved = value), Reflect.set(arguments, 0, 5) && saved !== value; ) {
		return true;
	}
	return false;
}
function captured(value) {
	var saved;
	function touch() {
		value = 5;
		return true;
	}
	for (; (saved = value), touch() && saved !== value; ) return true;
	return false;
}
globalThis.mapped = mapped;
globalThis.captured = captured;
console.log(count(1, 2, () => true), count(2, 2, () => false), mapped(1), captured(1));
