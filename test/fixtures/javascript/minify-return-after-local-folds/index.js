console.log((function (input) {
	input = 100;
	return input + 3;
})(1));
console.log((function (input) {
	input = [console.log("kept")];
	return input = 5;
})(0));
console.log((function (input) {
	const read = () => input;
	input = 8;
	return read();
})(1));
console.log((function (input) {
	return input = console.log(input);
})(7));
