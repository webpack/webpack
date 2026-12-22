(function () {
	let describe;
	describe = function () {
		return this.format("1.2.3");
	};
	Object.defineProperty(exports, "describe", {
		enumerable: true,
		value: describe
	});
	exports.format = (version) => "v" + version;
})();
