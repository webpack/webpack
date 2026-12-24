var require = {
	d: function (target, getters) {
		for (var key in getters) {
			Object.defineProperty(target, key, { enumerable: true, get: getters[key] });
		}
	}
};
function early(target) {
	try {
		console.log(target.Metric());
	} catch (error) {
		console.log(error.name);
	}
}
for (var id = 1; id <= 2; id++) {
	var exports = {};
	modules[id]({ exports: exports }, exports, require);
	console.log(exports.Metric());
}
