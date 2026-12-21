function format(value) {
	return "a" + ("b" + value + "c");
}
console.checkRotation = format;
console.log(format === console.checkRotation);
console.rotationLeft = function (value) {
	return "a" /*! KEEP left */ + ("b" + value + "c");
};
console.rotationFirst = function (value) {
	return "a" + /*! KEEP first */ ("b" + value + "c");
};
console.rotationTail = function (value) {
	return "a" + ("b" + value + /*! KEEP tail */ "c");
};
console.rotationOrdinary = function (value) {
	return "a" + /* ordinary prefix */ ("b" + value + "c");
};
console.log(
	console.checkRotation("X"),
	console.rotationLeft("X"),
	console.rotationFirst("X"),
	console.rotationTail("X"),
	console.rotationOrdinary("X")
);
