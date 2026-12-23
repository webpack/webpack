Object.defineProperty(Object.prototype, "01", {
	configurable: true,
	get() {
		delete this[0];
		return "getter";
	}
});
(function (first, second) {
	console.log([arguments[1], arguments["01"], arguments[0]].join(","));
})("a", "b");
delete Object.prototype["01"];
