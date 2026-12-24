function build(items) {
	const doubled = items.map((item) => item * 2);
	const label = "Total";
	function describe() {
		return label + ": " + doubled.join();
	}
	return describe;
}
