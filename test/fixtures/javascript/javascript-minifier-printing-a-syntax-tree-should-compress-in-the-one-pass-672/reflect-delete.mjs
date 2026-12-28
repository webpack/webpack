var stringAlias = String;
Reflect.deleteProperty(String.prototype, "concat");
try {
	console.log("a".concat("b"));
} catch (error) {
	console.log("deleted", error.name, error.constructor === TypeError);
}
