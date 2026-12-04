function twice(value) {
	return + +value;
}
function bitwise(value, scale) {
	return scale * +(value | 0);
}
function unsigned(value) {
	return +(value >>> 0) + 1;
}
function returned(value) {
	return +(value | 0);
}
function big(value) {
	try {
		return + +value;
	} catch (error) {
		return error.name;
	}
}
console.log(
	twice("4"),
	twice(null),
	bitwise(2.5, 3),
	unsigned(-1),
	returned(7.5),
	big(1n),
	`${+ +"8"}`
);
