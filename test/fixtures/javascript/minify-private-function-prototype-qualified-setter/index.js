(function () {
	eval("");
})();
globalThis.Object.defineProperty(Object.prototype, "qualified", {
	configurable: true,
	set(value) {
		console.log("qualified", value);
	}
});
(function () {
	function QualifiedSetter() {}
	QualifiedSetter.prototype.qualified = 14;
})();
