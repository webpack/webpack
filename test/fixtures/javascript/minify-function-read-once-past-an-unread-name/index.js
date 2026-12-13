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
// Read in its dead zone, the name throws before it is set.
(function (consume) {
	try {
		let early = late;
		const late = () => 1;
		consume(late);
	} catch (error) {
		log.push(error.name);
	}
})((fn) => log.push(fn()));
console.log(log.join());
