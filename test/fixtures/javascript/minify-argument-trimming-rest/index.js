function pick(first, unused) {
	return first;
}
function last(first, ...rest) {
	return rest[1];
}
function inspect(first) {
	return arguments[1];
}
console.log(pick("a", "b"), last("c", "d", "e"), inspect("f", "g"));
