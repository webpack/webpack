var saved = [];
function capture(fn) {
	saved.push(fn);
	return fn();
}
L: for (let i = 0; i < 4; i++)
	switch (
		capture(function () {
			return i;
		})
	) {
		case 2:
			break L;
		default:
			console.log("body", i);
	}
console.log(
	saved
		.map(function (read) {
			return read();
		})
		.join(",")
);
