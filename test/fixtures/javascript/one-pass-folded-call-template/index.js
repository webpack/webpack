function identity(value) {
	return value;
}
function first(value, other, last) {
	return value;
}
function forward(value) {
	return identity(value);
}
function defaulted(value, other, last = "hello") {
	return first(value);
}
console.saved = identity;
console.log(`${identity(2)} ${first("2")} ${forward(3)} ${defaulted("3")}`);
console.log(`${identity(4, console.log("extra"))} ${forward("$")}{`);
