console.record = console.log.bind(console);
console.throwGet = false;
console.method = function () {
	console.record(
		"call",
		this === void 0,
		this === console,
		Array.prototype.join.call(arguments, "|")
	);
};
console.side = function () {
	console.record("side");
	return 7;
};
Object.defineProperty(console, "log", {
	configurable: true,
	get: function () {
		console.record("get-log", this === console);
		if (console.throwGet) throw Error("authored getter");
		return console.method;
	}
});
