function make() {
	const api = {
		run: function () {
			return this === api;
		}
	};
	return function () {
		return api.run();
	};
}
export default make();
