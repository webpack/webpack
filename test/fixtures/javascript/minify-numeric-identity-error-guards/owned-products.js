function retainedProductOne() {
	return 1;
}
globalThis.ownedProductChecks = {
	late(value) {
		return value * 1 * (function () {
			try { return 2; } finally {}
		})();
	},
	erased(value) {
		return value * (function () {
			try { return 1; } finally {}
		})() * 2;
	},
	copied(value) {
		var converted = value * (function () {
			try { return 1; } finally {}
		})();
		return converted * 2;
	},
	unary(value) {
		return -(value * 1 * (function () {
			try { return 2; } finally {}
		})());
	},
	length(value) {
		return value * 1 * [10, 20].length;
	},
	epsilon(value) {
		return value * 1 * Number.EPSILON;
	},
	minimum(value) {
		return value * 1 * Number.MIN_VALUE;
	},
	retained(value) {
		return value * retainedProductOne() * 2;
	},
	prefix(value) {
		return value * 1 * (function () {
			globalThis.recordOwnedProduct("before");
			return 2;
		})();
	},
	getter(value) {
		return value * 1 * globalThis.ownedCoefficient.value;
	},
	callee(value) {
		return value * 1 * globalThis.ownedCoefficient.two();
	}
};
