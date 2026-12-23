const log = [];

(function () {
	// `v||v` folds to the constant passed, so its reads print nothing
	function start(v) {
		return second(1, v, v || v);
	}
	function second(first, unread, last) {
		return last;
	}
	log.push(start(null));
})();

console.log(JSON.stringify(log));
