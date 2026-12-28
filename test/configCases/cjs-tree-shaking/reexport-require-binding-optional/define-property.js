try {
	const missing = require("./missing-define-property");
	exports.enable = () => {
		Object.defineProperty(exports, "impl", { get: () => missing });
	};
} catch (_err) {
	exports.fallback = true;
}
