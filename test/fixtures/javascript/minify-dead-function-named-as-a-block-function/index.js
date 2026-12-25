// A function never declared, past a `break`, needs no `var` beside the function
// of its name a block around it declares, where the two are an early error.
const log = [];
const note = (value) => log.push(String(value));
function before() {
	done: {
		same(3);
		function same(value) {
			note(value);
		}
		break done;
		if (0) {
			function same() {}
		}
	}
	note(typeof same);
}
function after(kind) {
	switch (kind) {
		case 1: {
			note(typeof later);
			break;
			if (note) {
				function later() {
					return 1;
				}
			}
			function later() {
				return 2;
			}
		}
	}
	note(typeof later);
}
function alone() {
	done: {
		note("alone");
		break done;
		if (0) {
			function only() {}
		}
	}
	note(typeof only);
}
before();
after(1);
after(2);
alone();
console.log(log.join());
