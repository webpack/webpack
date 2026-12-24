var modules = {
	1: function (module, exports, require) {
		/*#__ACYCLIC_MODULE__*/
		require.r(exports);
		require.d(exports, { Metric: () => Metric, Other: () => Other });
		const counts = [1, 2, 3].map((count) => count * 2);
		const label = "Revenue";
		const format = (value) => label + ": " + value;
		function Metric(records) {
			return format(records.length) + counts.join();
		}
		function Other() {
			return label;
		}
	}
};
