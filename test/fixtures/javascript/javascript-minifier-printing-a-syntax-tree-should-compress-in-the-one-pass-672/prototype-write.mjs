var stringAlias = String;
String.prototype.concat = function (value) {
	return "prototype:" + value;
};
console.log("a".concat("b"));
