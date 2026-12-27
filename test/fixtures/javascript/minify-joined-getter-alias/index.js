(function () {
	const source = globalThis.console || {};
	function read() {
		return source;
	}
	const target = read();
	function supports() {
		return "error" in target;
	}
	console.log("supports error", supports());
})();
