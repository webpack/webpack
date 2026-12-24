var exports = {};
var require = {
	r: function (target) {
		Object.defineProperty(target, "__esModule", { value: true });
	},
	d: function (target, getters) {
		for (var key in getters) {
			Object.defineProperty(target, key, { enumerable: true, get: getters[key] });
		}
	}
};
modules[1]({ exports: exports }, exports, require);
console.log(exports.Metric([1, 2]), exports.Other());
