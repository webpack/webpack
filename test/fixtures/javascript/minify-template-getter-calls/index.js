(() => {
	const get = () => pass(12);
	function pass(value) {
		return value;
	}
	const first = `item-${get()}-a`, second = `item-${get()}-b`;
	console.log(first, second);
})();
(() => {
	const getPattern = () => RegExp(pass(12));
	function pass(value) {
		return value;
	}
	const first = `item-${getPattern()}-a`, second = `item-${getPattern()}-b`;
	console.log(first, second);
})();
