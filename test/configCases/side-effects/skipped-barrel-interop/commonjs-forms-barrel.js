Object.defineProperty(exports, "__esModule", { value: true });

const binding = require("./targets/named");

exports.binding = binding;
Object.defineProperty(exports, "getter", {
	enumerable: true,
	get: () => require("./targets/named")
});
exports.default = require("./targets/named");
