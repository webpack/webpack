(function () {
	function plugins(options) {
		var ignored = options.ignore,
			ignore = ignored === void 0 ? false : ignored,
			list = [options.name];
		if (ignore) return { plugins: list };
		return { overrides: list };
	}
	function pick(target, fallback) {
		var picked = (function () {
			if (target.key) return target.value;
			return fallback;
		})();
		var doubled;
		doubled = (function () {
			if (target.key) return target.value;
			return fallback;
		})();
		console.log(doubled * 2);
		return picked + 1;
	}
	function either(target, fallback) {
		return (function () {
			if (target.key) return target.value;
			return fallback;
		})();
	}
	console.log(
		plugins({ name: "a" }),
		plugins({ name: "b", ignore: true }),
		pick({ key: 1, value: 2 }, 3),
		pick({}, 4),
		either({}, 5)
	);
})();
