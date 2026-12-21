(function () {
	const seen = [];
	Object.setPrototypeOf(Object.getPrototypeOf(function () {}), {
		set observed(value) {
			seen.push(value);
		}
	});
	function run() {
		function local() {}
		local.saved = 1;
		local.observed = 2;
		class Plain {}
		Plain.saved = 3;
		Plain.observed = 4;
	}
	run();
	console.log(seen.join(","));
})();
