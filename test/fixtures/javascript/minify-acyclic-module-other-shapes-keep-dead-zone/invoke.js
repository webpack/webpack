var targets = [];
var require = {
	d: function (target, getters) {
		targets.push(target);
		for (var key in getters) {
			Object.defineProperty(target, key, {
				configurable: true,
				enumerable: true,
				get: getters[key]
			});
		}
	},
	e: function () {}
};
function call(fn) {
	try {
		console.log(fn());
	} catch (error) {
		console.log(error.name);
	}
	return {};
}
function probe() {
	for (var i = 0; i < targets.length; i++) {
		try {
			var value = targets[i].Metric;
			console.log(typeof value === "function" ? value() : value);
		} catch (error) {
			console.log(error.name);
		}
	}
	targets.length = 0;
}
for (var id = 0; id < modules.length; id++) {
	var exports = {};
	modules[id]({ exports: exports }, id === 3 ? { exports: exports } : exports, require);
	targets.length = 0;
	call(function () {
		return typeof exports.Metric === "function" ? exports.Metric() : exports.Metric;
	});
}
