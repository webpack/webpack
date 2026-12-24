var other = { d: function () {} };
var modules = [
	function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: Metric });
		probe();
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
		probe();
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
		probe();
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
		probe();
		const label = "pattern";
		function Metric() {
			return label;
		}
	},
	function (exports) {
		/*#__ACYCLIC_MODULE__*/
		exports.Metric = Metric;
		targets.push(exports);
		probe();
		const label = "one parameter";
		function Metric() {
			return label;
		}
	},
	function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, {
			get Metric() {
				call(Metric);
				return () => Metric;
			}
		});
		const label = "accessor";
		function Metric() {
			return label;
		}
	},
	function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: () => Metric });
		require.d((call(Metric), {}), { unused: () => 0 });
		const label = "target";
		function Metric() {
			return label;
		}
	}
];
