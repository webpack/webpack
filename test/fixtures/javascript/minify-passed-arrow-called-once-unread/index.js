(() => {
	function run(callback) {
		callback();
	}
	function apply(callback) {
		callback();
	}
	function twice(callback) {
		callback();
		callback();
	}
	function update(value) {
		apply(() => {
			value = 2;
		});
		console.log(value, arguments[0]);
	}
	run(() => {
		console.log("once");
	});
	twice(() => {
		console.log("twice");
	});
	update(1);
})();
