var log = [];
function run() {
	var box = { value: 1 };
	function swap() {
		box = { value: 2 };
		return 2;
	}
	(function (read, written) {
		if (read === written) log.push("same");
		log.push("tail");
	})(box.value, swap());
}
run();
console.log(log.join());
