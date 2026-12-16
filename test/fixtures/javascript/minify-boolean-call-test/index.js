function isSymbol(value) {
	return value != null;
}
function isKey(value) {
	return value == null || isSymbol(value) ? true : false;
}
console.log(isKey(null), isKey(0), isKey(""), isKey({}));
