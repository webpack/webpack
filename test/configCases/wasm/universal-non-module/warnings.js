"use strict";

// One per build: "script" and "entry-option" load as a plain script.
module.exports = Array.from({ length: 2 }, () => [
	/Universal wasm loading reads `import\.meta\.url`, which a plain script can't parse/,
	{ code: /^WARN_WEBPACK_UNIVERSAL_WASM_SCRIPT$/ }
]);
