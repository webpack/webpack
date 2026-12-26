function make() {
	const api = { run: () => arguments.length };
	return () => api.run();
}
export default make();
