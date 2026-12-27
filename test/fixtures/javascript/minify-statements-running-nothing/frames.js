globalThis.runFrames = function () {
	console.log("before");
	!(function frame(first = console.log("default"), ...rest) {
		console.log(
			"body",
			arguments.length,
			this === globalThis,
			new.target,
			eval("rest.length")
		);
	})();
	try {
		!(function parent() {
			function child() {
				return child.caller === parent;
			}
			console.log("caller", child());
		})();
	} catch (error) {
		console.log("frame-error", error.name, error.message);
	}
	console.log("after");
};
