const events = [];
const object = {
	get method() {
		events.push("get");
		return function (argument) {
			events.push("call:" + (this === object) + ":" + argument);
			return false;
		};
	}
};
globalThis.runReceiver(
	[1, 2],
	object,
	function () {
		events.push("key");
		return "method";
	},
	function (item) {
		events.push("argument");
		return "3:" + item;
	}
);
console.log(events.join("|"));
for (const method of [void 0, null, 2]) {
	try {
		globalThis.runReceiver(
			[1],
			{ method },
			function () {
				return "method";
			},
			function () {
				return 3;
			}
		);
	} catch (error) {
		console.log("receiver-error", error.name, error.message);
	}
}
