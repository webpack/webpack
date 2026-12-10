"use strict";

module.exports = Array.from(
	{ length: 5 },
	() =>
		/Universal wasm loading reads `import\.meta\.url`, which a plain script can't parse/
);
