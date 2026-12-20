function fallback(value, otherwise) {
	return value != null ? value : otherwise;
}
function assign(value, otherwise) {
	if (value == null) value = otherwise;
	return value;
}
[null, 0, ""].forEach(function (value) {
	console.log(fallback(value, 1), assign(value, 2));
});
