var held = [];
var require = {
	d: function (target, getters) {
		for (var key in getters) {
			Object.defineProperty(target, key, { enumerable: true, get: getters[key] });
		}
	},
	e: function () {}
};
function run(target) {
	for (var i = 0; i < held.length; i++) {
		try {
			console.log(held[i]());
		} catch (error) {
			console.log(error.name);
		}
	}
	if (target && target.Metric) held.push(target.Metric);
}
for (var id = 0; id < modules.length; id++) {
	var exports = {};
	modules[id]({ exports: exports }, id === 3 ? { exports: exports } : exports, require);
	if (exports.Metric) held.push(exports.Metric);
}
run();
