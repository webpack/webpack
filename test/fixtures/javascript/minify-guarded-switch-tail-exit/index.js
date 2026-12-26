// A `switch` whose only exit goes with the end of its function, in a branch
// picked by what its test runs.
const log = [];
const push = (value) => log.push(value);
function exits(value) {
	if ((push("tested"), 1)) {
		switch (value()) {
			case 1:
			default:
				return;
		}
	} else;
}
function runs(value) {
	if ((push("tested"), 1)) {
		switch (value) {
			case 1:
				push("one");
			default:
				return;
		}
	} else;
}
exits(() => push("read"));
runs(1);
runs(2);
console.log(log.join());
