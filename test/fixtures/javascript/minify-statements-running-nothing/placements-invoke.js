const events = [];
function supplied() {
	events.push("call");
	return 0;
}
console.log(
	"result",
	globalThis.runPlacement(null, supplied, {
		method(value) {
			events.push("method:" + value);
			return value;
		}
	})
);
console.log(events.join("|"));

console.log(
	"callable",
	globalThis.runPlacement(
		function (value) {
			events.push("handler:" + value);
		},
		supplied,
		{
			method(value) {
				events.push("method:" + value);
				return value;
			}
		}
	)
);
console.log(events.join("|"));
