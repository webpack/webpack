function patch() {
	module.exports.fromFn = 1;
}

module.exports = require("./settings?hoisted");
patch();
