// What a `switch` made an `if` runs past its exit is listed once, however many
// edits take it into a branch.
const log = [];
const push = (value) => log.push(value);
function pick(skip, value) {
	if (skip) {
		return;
	}
	push("picked");
	switch (value) {
		case 0: {
			return;
		}
		break;
		default:
			return 3;
	}
}
function run(skip, value) {
	if (skip) {
		return;
	}
	push("run");
	switch (value) {
		case 0: {
			return;
		}
		break;
		default: {
			push("default");
			return 0;
		}
	}
}
push(pick(true, 0));
push(pick(false, 0));
push(pick(false, 1));
push(run(true, 1));
push(run(false, 0));
push(run(false, 1));
console.log(log.join());
