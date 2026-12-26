function make() {
	const api = {
		run: function () {
			return this.value();
		},
		value: function () {
			return 42;
		}
	};
	return () => api.run();
}
export default make();
