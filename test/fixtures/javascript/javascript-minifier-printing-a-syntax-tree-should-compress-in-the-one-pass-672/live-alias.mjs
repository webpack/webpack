var stringAlias = String;
stringAlias.prototype.concat = function (value) {
	console.log("patched", String(this), value);
	return "owned:" + value;
};
console.log("a".concat("b"));
