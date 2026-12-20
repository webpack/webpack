const twice = value => value + value;
const alias = twice;
function identity(value) {
	return value;
}
function forward(value) {
	return identity(value);
}
function argument() {
	console.log("argument");
	return 1;
}
console.log(forward(alias).call(0, argument()));
