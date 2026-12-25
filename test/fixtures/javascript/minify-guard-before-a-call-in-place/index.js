// What follows an `if` that leaves is its `else`, also where that is a call
// whose function's statements print in its place.
const log = [];
const note = (value) => {
	log.push(value);
	return value % 3;
};
function branch(a, b) {
	if (a) {
		note(1);
		return;
	}
	!(function () {
		note(2);
		if (b) note(3);
	})();
}
function named(a, b) {
	function rest() {
		if (b) note(5);
	}
	if (a) {
		note(4);
		return;
	}
	rest();
}
function loop(a) {
	if (a) {
		note(6);
		return;
	}
	void (function () {
		for (let i = 0; i < 2; i++) note(7);
	})();
}
function label(a) {
	x: {
		if (!a) {
			break x;
		}
		!(function () {
			note(8);
			note(9);
		})();
	}
}
for (const run of [branch, named, loop, label]) {
	run(0, 1);
	run(1, 1);
	run(0, 0);
	log.push("|");
}
console.log(log.join(""));
