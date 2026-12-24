var other = { d: function () {} };
var modules = [
	function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: Metric });
		run();
		const label = "values";
		function Metric() {
			return label;
		}
	},
	function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { ["Metric"]: () => Metric }, 0);
		require.d(exports, { ...{ Metric: () => Metric } });
		require.d(exports, { ["Metric"]: () => Metric });
		run();
		const label = "computed";
		function Metric() {
			return label;
		}
	},
	function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		0;
		require.d(exports, getters());
		require?.d(exports, {});
		require["d"](exports, {});
		(0, require.d)(exports, {});
		other.d(exports, {});
		require.e(exports, { Metric: () => Metric });
		run();
		const label = "callees";
		function Metric() {
			return label;
		}
		function getters() {
			return { Metric: () => Metric };
		}
	},
	function (module, { exports }, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: () => Metric });
		run(exports);
		const label = "pattern";
		function Metric() {
			return label;
		}
	},
	function (exports) {
		/*#__ACYCLIC_MODULE__*/
		exports.Metric = Metric;
		run(exports);
		const label = "one parameter";
		function Metric() {
			return label;
		}
	}
];
