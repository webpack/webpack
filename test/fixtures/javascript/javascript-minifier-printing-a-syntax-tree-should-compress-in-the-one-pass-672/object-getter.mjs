var stringAlias = String;
Object.defineProperty(String.prototype, "concat", {
	get() {
		console.log("lookup");
		return function (value) { return "getter:" + value; };
	}
});
console.log("a".concat("b"));
