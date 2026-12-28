var stringAlias = String;
globalThis.String.prototype.concat = function (value) {
	return "global:" + value;
};
console.log("a".concat("b"));
