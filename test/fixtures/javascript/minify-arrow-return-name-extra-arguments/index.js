function readAfterArguments(first, second) {
	return (() => external)(first(), second());
}
function callAfterArgument(first) {
	return (() => external)(first())();
}
function spreadArgument(values) {
	return (() => external)(...values);
}
