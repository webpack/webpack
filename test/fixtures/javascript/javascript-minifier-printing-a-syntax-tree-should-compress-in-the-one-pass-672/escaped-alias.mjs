var stringAlias = String;
var holder = {};
holder.alias = stringAlias;
holder.alias.prototype.concat = function (value) {
	return "escaped:" + value;
};
console.log("a".concat("b"));
