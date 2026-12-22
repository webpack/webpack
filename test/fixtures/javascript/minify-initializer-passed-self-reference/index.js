function run(accept) {
	function load(value) {
		return accept(load, value);
	}
	const result = load(2);
	return result;
}
console.log(run((fn, n) => fn.length + n));
