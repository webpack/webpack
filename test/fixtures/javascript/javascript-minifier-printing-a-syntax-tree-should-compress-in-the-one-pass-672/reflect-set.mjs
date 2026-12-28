var stringAlias = String;
Reflect.set(String.prototype, "concat", function (value) {
	return "reflect:" + value;
});
console.log("a".concat("b"));
