(function () {
	const order = [];
	function numeric(value = (order.push("default"), 2)) { return value * 1; }
	function right() { return 2; }
	const argument = {
		get value() {
			order.push("get");
			return { valueOf: function () { order.push("convert"); return 2; } };
		}
	};
	console.log(numeric(argument.value) === right(order.push("right")), order.join(","));
	order.length = 0;
	console.log(numeric(undefined) === right(order.push("right")), order.join(","));
	order.length = 0;
	try {
		console.log(numeric({ valueOf: function () { order.push("bigint"); return 2n; } }) === right(order.push("unreached")));
	} catch (error) { console.log(error.name, order.join(",")); }
	order.length = 0;
	try {
		console.log(numeric({ valueOf: function () { order.push("symbol"); return Symbol(); } }) === right(order.push("unreached")));
	} catch (error) { console.log(error.name, order.join(",")); }
})();
