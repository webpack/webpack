try {
	const missing = require("./missing-assign");
	exports.enable = () => {
		exports.impl = missing;
	};
} catch (_err) {
	exports.fallback = true;
}
