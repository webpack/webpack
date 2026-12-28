var stringAlias = String;
Object.assign(String.prototype, {
	concat(value) { return "assigned:" + value; }
});
console.log("a".concat("b"));
