var log = [];
var counter = 0;
var next = function () {
	log.push("next");
	return ++counter;
};
var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const formatter = new Intl.NumberFormat("en-US");
		const formatAmount = (value) => formatter.format(value);
		const shortDate = (date) => date.slice(5).replace("-", "/");
		function Total(record) {
			return formatAmount(record.amount) + " " + shortDate(record.date);
		}
		function Page(record) {
			return [Total(record), formatAmount(record.amount), shortDate(record.date)];
		}
	},
	2: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const self = function () {
			return typeof this;
		};
		function Page() {
			return [self(), self()];
		}
	},
	3: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const count = function (value) {
			return arguments.length + value;
		};
		function Page() {
			return [count(1, 2), count(3)];
		}
	},
	4: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const twice = (value) => value + value;
		function Page() {
			return [twice(next()), twice(next()), log.length];
		}
	},
	5: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		let base = 1;
		const add = (value) => base + value;
		function Page() {
			const first = add(1);
			base = 10;
			return [first, add(1)];
		}
	},
	6: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var early = Page();
		const scale = (value) => value * 3;
		function Page() {
			return [scale(1), scale(2)];
		}
	},
	7: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const scale = (value) => value * 3;
		function Page() {
			return [1, 2].map(scale).concat(scale(3));
		}
	},
	8: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const after = (value) => next() + value;
		const maybe = (test, value) => (test ? value : 0);
		const minus = (left, right) => right - left;
		function Page() {
			return [
				after(next()),
				after(next()),
				maybe(false, next()),
				maybe(true, next()),
				minus(next(), next()),
				minus(next(), next()),
				log.length
			];
		}
	},
	9: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const method = (object) => object.read;
		const box = {
			value: 4,
			read() {
				return this === box;
			}
		};
		function Page() {
			return [method(box)(), method(box)()];
		}
	},
	10: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const factor = 2;
		const times = (value) => value * factor;
		function Page() {
			const factor = 5;
			return [times(3), times(factor)];
		}
	},
	11: function (module, exports, require) {
		require.r(exports);
		require.d(exports, { default: () => Page });
		const label = (record, unit) => record.name + ":" + unit + unit;
		function Page(record) {
			return [label(record, "kg"), label({ name: "b" }, 1)];
		}
	},
	12: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const missing = () => undeclaredInlineValue;
		function Page() {
			return [typeof missing(), typeof missing(), typeof missing()];
		}
	},
	13: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const kind = (value) => typeof value;
		function Page(record) {
			return [kind(record), kind(record.name), kind(undeclaredInlineArgument)];
		}
	},
	14: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const invoke = (fn, value) => fn(value);
		const box = {
			method: function () {
				"use strict";
				return typeof this;
			}
		};
		function Page() {
			return [invoke(box.method, 1), invoke(box.method, 2)];
		}
	},
	15: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var package = 1;
		const bump = () => package + 1;
		function Page() {
			"use strict";
			return [bump(), bump()];
		}
	},
	16: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		function Page(value) {
			const args = arguments;
			const after = (read) => (rewrite(), read);
			function rewrite() {
				args[0] = 2;
			}
			return [after(value), after(value)];
		}
	},
	17: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const last = function (value, value) {
			return value + 1;
		};
		function Page() {
			return [last(1, 2), last(3, 4)];
		}
	},
	18: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const plus = (value) => undeclaredInlineLeft + value;
		function Page() {
			const empty = null;
			return [plus(empty.x), plus(empty.x)];
		}
	},
	19: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const invoke = (fn, value) => fn(value);
		const box = {
			method: function () {
				"use strict";
				return typeof this;
			}
		};
		function Page() {
			return [invoke((box.method), 1), invoke((box.method), 2)];
		}
	},
	20: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const reads = [];
		const source = {
			get first() {
				reads.push("first");
				return 1;
			},
			get second() {
				reads.push("second");
				return 2;
			}
		};
		const add = (value) => source.first + value;
		function Page() {
			add(source.second);
			add(source.second);
			return reads;
		}
	},
	21: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const kind = (value) => typeof (value);
		function Page() {
			return [kind(1), kind(undeclaredInlineParenthesized)];
		}
	},
	22: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		function Page() {
			var count = 0;
			return class Counter {
				static get next() {
					count++;
					return "next";
				}
				static read() {
					const pair = (value) => [Counter.next, value];
					return [pair(count), pair(count)];
				}
			}.read();
		}
	},
	23: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		var count = 0;
		const base = {
			get next() {
				count++;
				return "next";
			}
		};
		const derived = { "__proto__": base };
		const pair = (value) => [derived.next, value];
		function Page() {
			return [pair(count), pair(count)];
		}
	},
	24: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { default: () => Page });
		const invoke = (fn, value) => fn(value);
		function Page() {
			var scoped = "local";
			return [invoke(eval, "typeof scoped"), invoke(eval, "typeof scoped")];
		}
	}
};
