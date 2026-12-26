const log = [];
const n = (value) => (log.push(value), value);

// The `default` of a labelled `switch` in blocks runs too.
function inBlocks(a) {
	{
		{
			K: switch (a) {
				case 1:
					n("one");
				default:
					n("rest");
			}
		}
	}
}

// One past a `continue` never runs.
function pastContinue(a) {
	do {
		switch (1) {
			case 1:
				continue;
		}
		M: switch (a) {
			case 1:
				n("never");
			default:
		}
	} while (false);
}

// Nor does a second `break`, which leaves no loop around.
function twoBreaks() {
	let count = 0;
	for (; 1; 1) {
		do {
			break;
			break;
		} while (1);
		if (n(count++) > 2) return count;
	}
}

function breakPastBoth(a, x) {
	let count = 0;
	for (; count++ < a; ) {
		if (x) break;
		else continue;
		break;
	}
	return count;
}

// A call before a labelled `break` throws.
function throwsFirst(a) {
	L: while (1) {
		(() => {
			throw n("thrown");
		})();
		if (n(a)) break L;
	}
}

// A body placed where a label of its name stands takes another.
function sameLabel(a) {
	L: for (let i = 0; i < 3; i++) {
		if (a) for (;;) if (n(i) < 1) continue L; else break;
		(() => {
			L: if (n(a)) {
				for (const item of [1, 2]) if (n(item) === i) break L;
				n("end");
			}
		})();
	}
}

// A label past a `return` goes with the `if` it holds, a loop with its `break`.
function pastReturn(a) {
	(() => {
		return n(a);
		L: if (0);
		else {
			n("never");
		}
	})();
	(() => {
		return n(a);
		for (;;) if (n("never")) break;
	})();
}

const run = (fn, ...args) => {
	try {
		log.push(fn(...args));
	} catch (error) {
		log.push(["caught", error]);
	}
};

for (const value of [0, 1, 2]) {
	run(inBlocks, value);
	run(pastContinue, value);
	run(breakPastBoth, 3, value);
	run(throwsFirst, value);
	run(sameLabel, value);
	run(pastReturn, value);
}
run(twoBreaks);

console.log(JSON.stringify(log));
