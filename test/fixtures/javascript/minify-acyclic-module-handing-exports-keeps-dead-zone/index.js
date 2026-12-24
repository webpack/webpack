var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: () => Metric });
		early(exports);
		const label = "Revenue";
		function Metric() {
			return label;
		}
	},
	2: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.d(exports, { Metric: () => Metric });
		early(arguments[1]);
		const label = "Revenue";
		function Metric() {
			return label;
		}
	}
};
