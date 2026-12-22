var original = Math.max;
try {
	Object.defineProperty(Math, "max", {
		configurable: true,
		get: function () {
			console.log("native getter");
			return function () {
				console.log("native call");
				return 4;
			};
		}
	});
	console.log(-Math.max());
} finally {
	Object.defineProperty(Math, "max", {
		configurable: true,
		writable: true,
		value: original
	});
}
