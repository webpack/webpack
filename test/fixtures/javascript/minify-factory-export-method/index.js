function make() {
	const api = {
		run: function (value) {
			return value;
		}
	};
	return () => api.run(1);
}
export default make();
