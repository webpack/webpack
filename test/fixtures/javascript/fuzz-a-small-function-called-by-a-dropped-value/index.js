(function () {
	function test(value) {
		if (same(value)) return 1;
		console.log("tested");
	}
	function same(value) {
		return value;
	}
	function run(value) {
		let unused = test(0);
		return { a: same(value) };
	}
	console.log(run(2).a);
})();
