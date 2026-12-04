(function () {
	function report() {
		console.log.apply(console, arguments);
	}
	function warn(container, type) {
		report("inserted", container, type);
	}
	function insert(fiber, node) {
		warn(fiber.container, node.type);
	}
	function swapped(fiber, node) {
		(function (container, type) {
			report("swapped", type, container);
		})(fiber.container, node.type);
	}
	var log = [];
	var fiber = {
		get container() {
			log.push("container");
			return "root";
		}
	};
	var node = {
		get type() {
			log.push("type");
			return "div";
		}
	};
	insert(fiber, node);
	swapped(fiber, node);
	console.log(log.join());
})();
