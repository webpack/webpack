var events = [];
var receiver = { mark: "receiver" };
Object.defineProperty(receiver, "send", {
	get() {
		events.push("get");
		return function () {
			events.push(this === receiver, Array.prototype.join.call(arguments, ":"));
		};
	}
});
(function () {
	function micro(value) { return value + "000"; }
	function formats(prefix) {
		var table = { f: micro, p: prefix };
		return table;
	}
	function locale(prefix) {
		receiver[(events.push("key"), "send")](
			(events.push("before"), "first"),
			formats(prefix).f(prefix.length),
			(events.push("after"), "last")
		);
	}
	locale("x");
})();
console.log(events.join("|"));
