var require = {
	r: function (target) {
		Object.defineProperty(target, "__esModule", { value: true });
	},
	d: function (target, getters) {
		for (var name in getters) {
			Object.defineProperty(target, name, { enumerable: true, get: getters[name] });
		}
	}
};
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24].forEach(function (id) {
	var exports = {};
	try {
		modules[id]({ exports: exports }, exports, require);
		console.log(
			JSON.stringify(exports.default({ amount: 1234.5, date: "2024-05-06", name: "a" }))
		);
	} catch (error) {
		console.log(id, error.name);
	}
});
