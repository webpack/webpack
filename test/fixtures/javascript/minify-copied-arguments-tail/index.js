function append(values) {
	return values.concat(0);
}
function collect() {
	var values = [];
	for (var index = 0; index < arguments.length; index++) {
		values[index] = arguments[index];
	}
	return append(values);
}
console.log(collect(1, [2]), collect());
