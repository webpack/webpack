var stringAlias = String;
String.prototype[Symbol.iterator] = function* () {
	console.log("iterator");
	yield "patched";
};
console.log([..."ab"].join("|"));
