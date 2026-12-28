var stringAlias = String;
Reflect.defineProperty(String.prototype, "concat", {
	value: function (value) { return "defined:" + value; }
});
console.log("a".concat("b"));
