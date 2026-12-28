var stringAlias = String;
Object.defineProperty(String.prototype, "concat", {
	get() {
		console.log("get-before-throw");
		var error = new Error("written concat message");
		Object.defineProperty(error, "message", {
			get() {
				console.log("message-read");
				return "exact authored message";
			}
		});
		throw error;
	}
});
try {
	console.log("a".concat("b"));
} catch (error) {
	console.log("caught", error.name, error.message);
}
