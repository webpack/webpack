var c = 1;
var calls = [];
function log(name) { calls.push(name); }
function empty() {}
sink(empty);
sink(empty);
export function probe(handler) {
	try {
		handler(function (value) {
			function empty() {}
			value >= 0 && empty(((c = 0), 0));
			value || empty((c = 2));
			value ? empty((c = 3)) : 0;
			value && empty((log("a"), log("b")));
			value && empty(value > 1 ? log("c") : log("d"));
			return c;
		});
	} catch (error) { console.log(error.message); }
}
