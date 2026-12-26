function make() {
	console.log("make");
	const api = {
		run: function () {
			return 1;
		}
	};
	return () => api.run();
}
export default make();
