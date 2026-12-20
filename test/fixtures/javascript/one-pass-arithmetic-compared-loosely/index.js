function odd(value) {
	return value % 2 !== 0;
}
function scaled(a, b) {
	return a * 2 === b * 3;
}
function lengthOdd(list) {
	return list.length % 2 === 1;
}
function unknown(a, b) {
	return a * b === 1;
}
function big(value) {
	try {
		return value % 2 !== 0;
	} catch (error) {
		return error.name;
	}
}
console.log(
	odd(3),
	odd("4"),
	scaled(3, 2),
	lengthOdd([1]),
	unknown(1n, 1n),
	big(3n),
	+(odd.length / 2)
);
