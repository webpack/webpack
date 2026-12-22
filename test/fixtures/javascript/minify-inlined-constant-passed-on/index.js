const log = [];

(function () {
	// read often enough to keep its name, `value` is passed one already inlined
	function show(value) {
		value ? value : log.push(value);
	}
	function start(item) {
		show(item);
	}
	function begin(first) {
		start(first);
	}
	begin(null);
})();

console.log(JSON.stringify(log));
