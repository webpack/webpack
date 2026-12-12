var log = [];
(function () {
	var unusedExport;
	unusedExport = 1;
	unusedExport = strip;
	var alias = strip;
	function strip(fn, options) {
		delete options.extra;
		return fn(options);
	}
	globalThis.load = function (fn, options) {
		if (options.skip) return strip(fn, options);
		return fn(options);
	};
})();
log.push(
	globalThis.load(
		function (options) {
			return "extra" in options;
		},
		{ skip: true, extra: 1 }
	)
);
console.log(log.join());
