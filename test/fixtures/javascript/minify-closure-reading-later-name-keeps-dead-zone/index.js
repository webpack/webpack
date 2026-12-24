function reads(items) {
	const doubled = items.map(() => label);
	const label = "Total";
	function describe() {
		return label + doubled;
	}
	return describe;
}
function calls(items) {
	const doubled = items.map(() => describe());
	const label = "Total";
	function describe() {
		return label;
	}
	return doubled;
}
function aliases(items) {
	const call = () => describe();
	const doubled = items.map(call);
	const label = "Total";
	function describe() {
		return label;
	}
	return doubled;
}
