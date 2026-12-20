"use strict";

module.exports = require("./webpack.config").map(() => [
	/A worker with `type: "classic"` cannot use a module external/
]);
