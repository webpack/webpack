(function (root, factory) {
	if (typeof exports === "object" && typeof module !== "undefined") {
		factory(exports);
	} else {
		factory((root.umd = {}));
	}
})(this, function (exports) {
	exports.parse = function () {
		return "parsed";
	};
});
