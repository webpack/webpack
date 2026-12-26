(function () {
	(function inner() {
		while (console.log("guard") === undefined && run());
	})();
	function run() {
		console.log("effect");
	}
})();
