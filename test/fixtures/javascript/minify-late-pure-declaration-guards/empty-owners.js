function run(value) {
	function direct(argument) {}
	{
		function nested(argument) {}
		console.log("block", nested.length);
	}
	switch (value) {
		case 1: {
			function selected(argument) {}
			console.log("case", selected.length);
			break;
		}
		default:
			console.log("default");
	}
	class Holder {
		static {
			function inside(argument) {}
			console.log("static", inside.length);
		}
	}
	direct({
		get value() {
			throw new Error("unread property");
		}
	});
	return Holder;
}
console.log(typeof run(1));
