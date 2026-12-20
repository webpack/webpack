(function () {
	function size() {
		return 12;
	}
	const width = size();
	console.log(width, width * 2);
})();
(function () {
	const prefix = () => "tmp";
	const first = `${prefix()}-a`,
		second = `${prefix()}-b`;
	console.log(first, second);
})();
