console.values = { ok: 1, hello: 1, other: 2 };
console.throwAt = "";
console.makeError = function (name) {
	return Object.defineProperty(Error("ignored"), "message", {
		get: function () {
			console.log("message", name);
			return "authored " + name;
		}
	});
};
["ok", "hello", "other"].forEach(function (name) {
	Object.defineProperty(Function("return this")(), name, {
		configurable: true,
		get: function () {
			console.log("get", name, this === Function("return this")());
			if (console.throwAt === name) throw console.makeError(name);
			return console.values[name];
		}
	});
});
console.test = function () {
	console.log("test-call", this === console);
	return console.values.hello;
};
