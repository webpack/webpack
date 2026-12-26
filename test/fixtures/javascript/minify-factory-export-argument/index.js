function make(value) {
	return value;
}
function create() {
	const api = {
		run: function () {
			return 1;
		}
	};
	return () => api.run();
}
console.log(create()());
function build() {
	return 2;
}
export default make(build());
