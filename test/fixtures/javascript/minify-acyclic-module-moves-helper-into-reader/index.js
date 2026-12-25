var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Metric(records) {
			return "total " + total(records);
		}
		function Page(records) {
			return [Metric(records), Metric([1])];
		}
	},
	2: function (module, exports, require) {
		require.r(exports);
		require.d(exports, { default: () => Page });
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Metric(records) {
			return "total " + total(records);
		}
		function Page(records) {
			return [Metric(records), Metric([1])];
		}
	},
	3: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var early = Page([1]);
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Metric(records) {
			return "total " + total(records);
		}
		function Page(records) {
			return [Metric(records), Metric([1])];
		}
	},
	4: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const make = () => Page([1]);
		var early = make();
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	5: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var rows = Array.from({ length: 2 }, (_, index) => index + 1);
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records.concat(rows));
		}
	},
	6: function (module, exports, require) {
		"use strict";
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, ["default", 0, read]);
		var names = {};
		require.d(names, { first: () => "first" });
		class Box {
			["get" + "Size"]() {
				return this.size || 2;
			}
		}
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function read(records) {
			return "total " + total(records) + new Box().getSize() + names.first;
		}
	},
	7: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var count = arguments.length;
		const total = (records) => records.reduce((sum, record) => sum + record, count);
		function Page(records) {
			return "total " + total(records);
		}
	},
	8: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		if (module.exports === exports) return;
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	9: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var target = new Proxy(
			{},
			{
				defineProperty: function (object, key, descriptor) {
					if (descriptor.get) descriptor.get();
					return Reflect.defineProperty(object, key, descriptor);
				}
			}
		);
		require.d(target, { value: () => Page([1]) });
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	10: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		class Runner {
			static run() {
				return Page([1]);
			}
			static {
				this.run();
			}
		}
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	11: function (module, exports, require) {
		// /*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	12: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		(function () {
			class Runner {
				static run() {
					return Page([1]);
				}
				static {
					this.run();
				}
			}
		})();
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	13: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		class Runner extends class {
			static run() {
				return Page([1]);
			}
		} {
			static value = super.run();
		}
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	14: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var Runner = class Local {
			static run() {
				return Page([1]);
			}
			static {
				Local.run();
			}
		};
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	15: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var made = new (class {
			constructor() {
				Page([1]);
			}
		})();
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	},
	16: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var target = new Proxy(
			{},
			{
				defineProperty: function (object, key, descriptor) {
					if (descriptor.get) descriptor.get();
					return Reflect.defineProperty(object, key, descriptor);
				}
			}
		);
		require.d(target, {
			value: () =>
				new (class {
					run() {
						return Page([1]);
					}
				})().run()
		});
		const total = (records) => records.reduce((sum, record) => sum + record, 0);
		function Page(records) {
			return "total " + total(records);
		}
	}
};
