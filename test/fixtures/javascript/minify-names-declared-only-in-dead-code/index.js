const log = [];
const h = (...values) => log.push(values.length, ...values.map(String));

// The dead loop declares `x`, though what follows the guard moves into it.
function pastGuard(z) {
	h(x);
	if (z) return;
	while (0) {
		x = 6;
		var x = 3;
	}
	h(9);
}

function pastContinue(z) {
	for (let i = 0; i < 2; i++) {
		h(x);
		if (z) continue;
		while (0) {
			x = 6;
			var x = 3;
		}
		h(i);
	}
}

function pastElse(z) {
	h(x);
	if (z) h(5);
	else return;
	while (0) {
		x = 6;
		var x = 3;
	}
	h(9);
}

// An `if` never reached declares `x` too, its own read of it folded or not.
function pastExit(z) {
	if (1) return h(x);
	if (z) {
		var x = 3;
		h(x);
	}
}

function pastBreak(z) {
	for (;;) {
		if (1) {
			h(x);
			break;
		}
		if (z) {
			var x = 3;
			h(x);
		}
	}
}

function pastExitTwo(z) {
	if (1) return h(x, y);
	if (z) {
		var x = 3,
			y = x;
		h(y);
	} else {
		var y = 5;
		h(y);
	}
}

for (const fn of [
	pastGuard,
	pastContinue,
	pastElse,
	pastExit,
	pastBreak,
	pastExitTwo
]) {
	for (const value of [false, true]) {
		try {
			fn(value);
		} catch (error) {
			log.push(error.name);
		}
	}
}
console.log(log.join());
