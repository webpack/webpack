function mapped(value) {
	var fallback = 3;
	value ||= fallback;
	return [value, arguments[0]].join(":");
}
function written(value) {
	var fallback = 3;
	arguments[0] = value ? 5 : 4;
	value ||= fallback;
	return value;
}
console.log(mapped(0), mapped(1), written(0), written(1));
