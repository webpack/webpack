var log = [];
function report(value) {
	log.push("start");
	if (value > 1) log.push("big");
	if (!value) log.push("none");
	if (value === 1) {
		(function () {
			log.push("one");
		})();
	}
	return log;
}
report(0);
report(1);
console.log(report(2));
