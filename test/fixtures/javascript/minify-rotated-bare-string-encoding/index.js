console.rotationEmpty = function (value) {
	return "" + ("" + value + "c");
};
console.rotationQuotes = function (value) {
	return "a'" + ('b"' + value + "c");
};
console.rotationEscapes = function (value) {
	return "a\\\n" + ("b\t" + value + "c");
};
console.rotationUnicode = function (value) {
	return "α\u2028" + ("😀" + value + "c");
};
console.rotationSurrogate = function (value) {
	return "\ud800" + ("\udfff" + value + "c");
};
console.rotationTemplateText = function (value) {
	return "${x}" + ("`" + value + "c");
};
console.log(JSON.stringify(console.rotationEmpty("X")));
console.log(JSON.stringify(console.rotationQuotes("X")));
console.log(JSON.stringify(console.rotationEscapes("X")));
console.log(JSON.stringify(console.rotationUnicode("X")));
console.log(JSON.stringify(console.rotationSurrogate("X")));
console.log(JSON.stringify(console.rotationTemplateText("X")));

console.rotationEmptyNumeric = function (value) {
	return "" + ("" + value + 3);
};
console.log(JSON.stringify(console.rotationEmptyNumeric(2)));
