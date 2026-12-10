"use strict";

module.exports = require("./webpack.config").map(() => [
	/Universal wasm loading reads `import\.meta\.url`, which a classic web worker can't parse/
]);
