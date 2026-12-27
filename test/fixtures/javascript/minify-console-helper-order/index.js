(function () {
	const result = load();
	console.log(result);
	function load() {
		console.log("load");
		return 1;
	}
})();
