function identity(value) { return value; }
function twice(input) {
	const alias = identity(input);
	return alias.left + alias.right;
}
function write(input) {
	const alias = identity(input);
	input++;
	return [alias, input];
}
function effect(input) {
	const alias = identity(input, console.log("extra"));
	return alias + identity(input, console.log("again"));
}
console.log(twice({ left: 1, right: 2 }), write(4), effect(3));
console.log(twice({ left: 4, right: 5 }), write(2), effect(1));
