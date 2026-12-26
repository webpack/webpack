var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		let count = 0;
		const table = {};
		const key = {
			toString() {
				count++;
				return "x";
			}
		};
		const pair = (value) => [table[key], value];
		function Page() {
			return [pair(count), pair(count)];
		}
	}
};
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
var exports = {};
modules[1]({ exports: exports }, exports, require);
console.log(JSON.stringify(exports.default()));
