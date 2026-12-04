(function () {
	function measure(t) {}
	function scale(t) {}
	var log = [];
	var element = {
		rect: function () {
			log.push("rect");
			return 1;
		},
		get x() {
			log.push("x");
			return 2;
		}
	};
	console.log(measure(element) ? scale(element) : element.rect());
	console.log(
		(function (t) {})(element) ? 1 : 2,
		(function () {})(element.x) ? 3 : 4,
		(async function () {})() ? 5 : 6,
		(function () {
			return;
		})() || 7
	);
	(function () {})(element.x);
	console.log(log.join());
})();
